/// <reference types="node" />
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import type { DataIndex, Handnote, IdIndex, Job, Question } from '../../data/types';
import { examDateKey } from '../../lib/exam';
import { legacy } from '../../lib/legacyApp.testutil';
import { parseInfo, recentExams } from './info';
import { splitMarkdown } from './split';

const DATA = fileURLToPath(new URL('../../../public/data/', import.meta.url));
const read = <T,>(p: string): T => JSON.parse(readFileSync(DATA + p, 'utf8')) as T;
const built = existsSync(DATA + 'index.json');

test('splitting a note keeps every line, cuts only at headings outside code fences', () => {
  const text = ['# A', 'x'.repeat(50), '```', '# not a heading', 'y'.repeat(50), '```', '## B', 'z', '$$', '# in math', '$$', '### C', 'w'].join('\n');
  const parts = splitMarkdown(text, 10);
  assert.equal(parts.join('\n'), text);
  assert.deepEqual(parts.map(p => p.split('\n')[0]), ['# A', '## B', '### C']);
});

test('real hand notes split into whole pieces', { skip: !built && 'run scripts/build_next_data.py first' }, () => {
  for (const f of readdirSync(DATA + 'handnotes')) {
    const body = read<Handnote>('handnotes/' + f).body;
    const parts = splitMarkdown(body);
    assert.equal(parts.join('\n'), body);
    parts.forEach(p => assert.equal(((p.match(/^\s*```/gm) || []).length) % 2, 0, f));
  }
});

test('info panel sections match app.js parseInfo()', () => {
  const L = legacy<{ parseInfo(t: string): string }>(['parseInfo'], { md: (t: string) => `<md>${t}</md>`, esc: (t: string) => t });
  const html = (t: string) => parseInfo(t).map(s => 'title' in s ? `<details class="subj"><summary><b>${s.title}</b></summary><md>${s.body}</md></details>` : `<md>${s.body}</md>`).join('');
  const sample = readFileSync(fileURLToPath(new URL('../../../info-panel.md', import.meta.url)), 'utf8');
  for (const t of [sample, '', '  ', 'intro only', '# Head\nintro\n## One\nbody\n## Two \nmore\n']) assert.equal(html(t), L.parseInfo(t));
});

test('recent exams: the newest exam rows with their visible MCQ counts', { skip: !built && 'run scripts/build_next_data.py first' }, () => {
  const index = read<DataIndex>('index.json'), ids = read<IdIndex>('ids.json'), jobs = read<Job[]>('jobs.json');
  const bank: Question[] = index.mcq.topics.flatMap(t => read<Question[]>(`mcq/${t.topic}.json`));
  for (const src of ['both', 'previous', 'practice'] as const) {
    const visible = new Set(bank.filter(q => src === 'both' || q.source === src).map(q => q.id));
    const want = jobs.map(j => [j.name, j.ids.filter(id => visible.has(id)).length] as [string, number]).filter(([, n]) => n > 0)
      .sort((a, b) => (examDateKey(a[0]) < examDateKey(b[0]) ? 1 : examDateKey(a[0]) > examDateKey(b[0]) ? -1 : a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
    const got = recentExams(jobs, ids, src);
    assert.equal(got.length, Math.min(12, want.length), src);
    assert.deepEqual(got.map(([, n]) => n), got.map(([name]) => want.find(([w]) => w === name)![1]), src);
    assert.deepEqual(got.map(([name]) => examDateKey(name)), want.slice(0, 12).map(([name]) => examDateKey(name)), src);
  }
  assert.ok(examDateKey('X 04-12-26') > examDateKey('Y 2025'));
});
