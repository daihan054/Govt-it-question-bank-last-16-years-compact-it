/// <reference types="node" />
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { cleanProgress, importDeletes } from './clean';

const fixture = (name: string) => JSON.parse(readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8'));

test('real saved progress passes through unchanged', () => {
  for (const name of ['legacy-snapshot.json', 'legacy-snapshot-nodelete.json']) {
    const snap = fixture(name);
    assert.deepEqual(cleanProgress(snap), snap, name);
  }
});

test('a crafted file loses the parts that could break screens or delete odd names', () => {
  const out = cleanProgress({
    results: [
      { file: 'exam_1.json', answers: [{ id: 'a', status: 'correct' }], score: 1 },
      { file: 'x.json', answers: 'x' },
      { file: 'y.json', score: '<img src=x onerror=alert(1)>' },
      { file: '../../etc.json' },
      'junk',
    ],
    practice: [{ id: 'q', status: 'correct', at: '2026-01-01' }, { id: 1, at: 2 }],
    written: [{ id: 'w', grade: 'ok', at: 't' }, { id: 'w', grade: 'evil', at: 't' }],
    bookmarks: ['a', 3, null],
    drafts: { a: 'text', b: { x: 1 } },
    settings: { correct: 1, odd: { deep: true } },
    course: { 1: { t: 5, d: 10 }, 2: { t: 'x' } },
    deleted: ['exam_1.json', 'not a file', '<script>.json'],
    extra: 'dropped',
  });
  assert.deepEqual(out, {
    results: [{ file: 'exam_1.json', answers: [{ id: 'a', status: 'correct' }], score: 1 }],
    practice: [{ id: 'q', status: 'correct', at: '2026-01-01' }],
    written: [{ id: 'w', grade: 'ok', at: 't' }],
    bookmarks: ['a'],
    drafts: { a: 'text' },
    settings: { correct: 1 },
    course: { 1: { t: 5, d: 10 } },
    deleted: ['exam_1.json'],
  });
});

test('not an object, and __proto__ keys, do nothing', () => {
  assert.equal(cleanProgress(null), null);
  assert.equal(cleanProgress([1]), null);
  assert.equal(cleanProgress('x'), null);
  const out = cleanProgress(JSON.parse('{"settings":{"__proto__":{"polluted":true},"correct":2},"drafts":{"constructor":"x"}}'));
  assert.deepEqual(out, { settings: { correct: 2 }, drafts: {} });
  assert.equal(({} as Record<string, unknown>).polluted, undefined);
  assert.equal(Object.getPrototypeOf(out!.settings), Object.prototype);
});

test('importDeletes counts the results an import would remove', () => {
  const current = { results: [{ file: 'a.json' }, { file: 'b.json' }], writtenResults: [{ file: 'w.json' }] };
  assert.equal(importDeletes(current, cleanProgress({ deleted: ['a.json', 'w.json', 'zz.json'] })), 2);
  assert.equal(importDeletes(current, cleanProgress({})), 0);
  assert.equal(importDeletes(current, null), 0);
});
