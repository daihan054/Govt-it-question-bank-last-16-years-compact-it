/// <reference types="node" />
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import type { Result, RunningExam } from '../state/types';
import { ymd } from './dates';
import {
  answeredByTopic, coverage, coverNote, customExam, examinedSubs, examList, leftButton, leftNote, leftTitle, poolBySub, subDone, examSubs, finishExam, IT_QUOTA, pick, practiceAsExam, PRESETS, presetExam, quizBase, quizExam, quizTree,
  resultFileName, resultPct, resultTopics, rng, scale, scopeOf, scopeResults, scopeTitle, secondsLeft, shuffle, startExamState, subKey, toggleAnswer, topicCounts, topicDone,
} from './exam';
import { progress } from './history';
import { legacy } from './legacyApp.testutil';
import { examPool, visibleBank, withDefaults } from './settings';
import { testBank } from './testBank.testutil';

process.env.TZ = 'Asia/Dhaka';

const BANK = testBank();
const BY_ID = new Map(BANK.map(q => [q.id, q]));
const LEGACY = ['ymd', 'addDays', 'GAPS', 'progress', 'settings', 'gradable', 'isVisible', 'visibleBank', 'examPool', 'rng', 'shuffle', 'scale', 'IT_QUOTA', 'PRESETS',
  'pick', 'presetExam', 'GENERAL', 'NAMES', 'tn', 'TITLE_SEP', 'SEP', 'scopeOf', 'scopeResults', 'examinedSubs', 'examSubs',
  'poolBySub', 'LEFT_TAG', 'leftTitle', 'examList', 'topics'];
const old = (STATE: object, env: object = {}) => legacy(LEGACY, { STATE, BANK, BY_ID, ...env });

test('rng and shuffle give the same sequence as app.js', () => {
  const L = old({ settings: {} });
  const a = rng('daily-2026-12-26'), b = L.rng('daily-2026-12-26');
  for (let i = 0; i < 20; i++) assert.equal(a(), b());
  const list = Array.from({ length: 50 }, (_, i) => i);
  assert.deepEqual(shuffle(list, rng('x')), L.shuffle(list, L.rng('x')));
  assert.deepEqual(list, Array.from({ length: 50 }, (_, i) => i));
});

test('scale, IT_QUOTA and PRESETS match app.js', () => {
  const L = old({ settings: {} });
  assert.deepEqual(IT_QUOTA, L.IT_QUOTA);
  assert.deepEqual(PRESETS, L.PRESETS);
  assert.deepEqual(scale(IT_QUOTA, 37), L.scale(IT_QUOTA, 37));
  assert.equal(Object.values(PRESETS.daily.quota).reduce((a, b) => a + b, 0), 50);
});

test('daily presets are the same exam as app.js builds for the day', () => {
  for (const src of ['both', 'previous']) {
    const STATE = { settings: { questionSource: src }, results: [], practice: [] };
    const L = old(STATE);
    const pool = examPool(visibleBank(BANK, withDefaults(STATE.settings as never)));
    for (const key of ['daily', 'general']) {
      const ours = presetExam(key, pool, null, ymd());
      const theirs = L.presetExam(key);
      assert.equal(ours.id, theirs.id);
      assert.equal(ours.title, theirs.title);
      assert.deepEqual(ours.questions.map(q => q.id), theirs.questions.map((q: { id: string }) => q.id));
    }
  }
});

test('pick without a seed puts unseen questions first', () => {
  const pool = examPool(BANK);
  const hist = progress([], pool.filter(q => q.topic === 'database').slice(1).map(q => ({ id: q.id, status: 'correct', at: '2026-01-01T00:00:00Z' })) as never);
  const out = pick({ database: 1 }, pool, null, hist, rng('r'));
  assert.equal(out[0].id, pool.find(q => q.topic === 'database')!.id);
});

test('finishExam rebuilds the old result objects byte for byte', () => {
  const snap = JSON.parse(readFileSync(new URL('../state/fixtures/legacy-snapshot.json', import.meta.url), 'utf8'));
  for (const r of snap.results as Result[]) {
    const submitted = new Date(r.submitted_at);
    const S: RunningExam = {
      id: r.exam_id, title: r.exam_title, minutes: r.time_limit_sec / 60, ids: r.answers.map(a => a.id), marks: r.marks,
      startedAt: submitted.getTime() - r.time_used_sec * 1000, answers: {}, scope: r.scope || null,
    };
    r.answers.forEach(a => { if (a.chosen !== null) S.answers[a.id] = a.chosen; });
    const qs = r.answers.map(a => ({ id: a.id, topic: a.topic, sub: '', q: a.q as string, options: a.options as string[], answer: a.correct_idx }));
    const { file, ...rest } = r;
    assert.equal(JSON.stringify(finishExam(S, qs, r.auto_submitted, submitted)), JSON.stringify(rest));
    assert.ok(file.startsWith(r.exam_id + '_'));
  }
});

test('startExamState, toggleAnswer, secondsLeft follow the exam screen', () => {
  const s = withDefaults({ wrong: 0.5, perQSec: 60 });
  const qs = BANK.slice(0, 3);
  const S = startExamState({ id: 'custom', title: 't', questions: qs }, s, 1000);
  assert.deepEqual(S, { id: 'custom', title: 't', minutes: 3, ids: ['q0', 'q1', 'q2'], marks: { correct: 1, wrong: -0.5 }, startedAt: 1000, answers: {}, scope: null });
  const quiz = startExamState({ id: 'quiz', title: 'Quiz Master', questions: qs, marks: { correct: 1, wrong: -0 } }, s, 0);
  assert.deepEqual(quiz.marks, { correct: 1, wrong: -0 });
  const a = toggleAnswer(S, 'q0', 2);
  assert.deepEqual(a.answers, { q0: 2 });
  assert.deepEqual(toggleAnswer(a, 'q0', 2).answers, {});
  assert.deepEqual(S.answers, {});
  assert.equal(secondsLeft(S, 1000 + 60000), 120);
  const r = finishExam(a, qs.map(q => ({ ...q, answer: 2 })), true, new Date(1000 + 999999999));
  assert.equal(r.time_used_sec, 180);
  assert.equal(r.score, 1);
  assert.equal(r.skipped, 2);
  assert.equal('scope' in r, false);
});

test('result file names, percentage and topic table', () => {
  assert.equal(resultFileName('daily-2026-12-26', new Date('2026-12-26T09:21:35.786Z')), 'daily-2026-12-26_20261226092135786.json');
  assert.equal(resultPct({ score: 1.25, max_score: 8 }), 16);
  assert.equal(resultPct({ score: 0, max_score: 0 }), 0);
  const t = resultTopics({ answers: [{ topic: 'a', status: 'correct' }, { topic: 'b', status: 'wrong' }, { topic: 'a', status: 'wrong' }] } as never);
  assert.deepEqual(t, [['b', { n: 1, ok: 0 }], ['a', { n: 2, ok: 1 }]]);
});

test('scopes, legacy title match, ticks and topicDone match app.js', () => {
  const subsOf = (t: string) => [...new Set(BANK.filter(q => q.topic === t && q.answer !== null && q.options.length > 1 && !q.conflict).map(q => q.sub))];
  const results = [
    { exam_id: 'custom', exam_title: 'x', scope: { topic: 'database', sub: subsOf('database')[0] } },
    { exam_id: 'custom', exam_title: 'Database — ' + subsOf('database')[1] },
    { exam_id: 'custom', exam_title: 'Database — সব প্রশ্ন' },
    { exam_id: 'custom', exam_title: 'Computer Networks — ' + subsOf('computer-networks')[0] },
    { exam_id: 'quiz', exam_title: 'Database — ' + subsOf('database')[2] },
    { exam_id: 'custom', exam_title: 'Custom: Database' },
    ...subsOf('oop').map(s => ({ exam_id: 'custom', exam_title: scopeTitle('oop', s) })),
  ];
  const STATE = { settings: {}, results, practice: [] };
  const L = old(STATE);
  results.forEach(r => assert.deepEqual(scopeOf(r), L.scopeOf(r)));
  assert.deepEqual(scopeOf(results[2]), { topic: 'database', sub: '' });
  assert.deepEqual([...examinedSubs(results)], [...L.examinedSubs()]);
  const vis = visibleBank(BANK, withDefaults({}));
  for (const t of ['database', 'oop', 'computer-networks', 'nothing']) assert.deepEqual(examSubs(t, vis), L.examSubs(t));
  for (const sc of [{ topic: 'database', sub: '' }, { topic: 'database', sub: subsOf('database')[1] }]) {
    assert.deepEqual(scopeResults(results, sc), L.scopeResults(sc));
  }
  assert.ok(examinedSubs(results).has(subKey('database', subsOf('database')[0])));
});

test('coverage: wrong plus untouched questions stay until every one is last answered correctly', () => {
  const gradableIn = (t: string, s?: string) =>
    BANK.filter(q => q.topic === t && (s === undefined || q.sub === s) && q.answer !== null && q.options.length > 1);
  const subsOf = (t: string) => [...new Set(gradableIn(t).filter(q => !q.conflict).map(q => q.sub))];
  const vis = visibleBank(BANK, withDefaults({}));
  const pool = poolBySub(vis);
  const L = old({ settings: {}, results: [], practice: [] });
  assert.deepEqual([...pool], [...L.poolBySub()].map(([k, v]: [string, { id: string }[]]) => [k, v.map(q => q.id)]));
  let clock = 0;
  const exam = (sc: { topic: string; sub: string } | null, list: { id: string }[], how: (i: number) => 'correct' | 'wrong' | 'skipped') => ({
    exam_id: sc ? 'custom' : 'daily', exam_title: 'x', ...(sc ? { scope: sc } : {}),
    submitted_at: new Date(Date.UTC(2026, 0, 1, 0, 0, clock++)).toISOString(),
    answers: list.map((q, i) => {
      const st = how(i);
      return { id: q.id, chosen: st === 'skipped' ? null : st === 'correct' ? 1 : 0, correct_idx: 1, status: st };
    }),
  });

  const [t, s] = ['database', 'Test subtopic'];
  const sc = { topic: t, sub: s };
  const all = Array.from({ length: 40 }, (_, i) => ({ id: 'q' + i }));
  const pool40 = new Map([...pool, [subKey(t, s), all.map(q => q.id)]]);

  const first = [exam(sc, all, i => (i >= 20 ? 'skipped' : i < 5 ? 'wrong' : 'correct'))];
  let c = coverage(t, s, answeredByTopic(first), pool40);
  assert.equal(c.total, all.length);
  assert.equal(c.wrong, 5);
  assert.equal(c.untouched, all.length - 20);
  assert.equal(c.done, 15);
  assert.equal(c.left.length, c.wrong + c.untouched);
  assert.deepEqual(c.left, all.map(q => q.id).filter((_, i) => i < 5 || i >= 20));
  assert.equal(coverNote(c), ' · পরীক্ষায় সঠিক 15/40');
  assert.equal(subDone(t, s, answeredByTopic(first), pool40), false);
  assert.equal(c.left.length, 25);
  assert.equal(leftNote(c), 'গত পরীক্ষায় 20 টি প্রশ্ন ধরা হয়নি, 5 টি ভুল হয়েছে — এগুলো দিয়ে পরীক্ষা দিন আর সবুজ ✓ পান');
  assert.equal(leftButton(c), 'ভুল ও বাকি 25 টি দিয়ে পরীক্ষা দিন');

  const leftQs = c.left.map(id => ({ id }));
  const second = [...first, exam(sc, leftQs, i => (i < 2 ? 'wrong' : i < 4 ? 'skipped' : 'correct'))];
  c = coverage(t, s, answeredByTopic(second), pool40);
  assert.deepEqual(c.left, leftQs.slice(0, 4).map(q => q.id));
  assert.equal(c.wrong, 4);
  assert.equal(c.untouched, 0);
  assert.equal(leftNote(c), 'গত পরীক্ষায় 4 টি ভুল হয়েছে — এগুলো দিয়ে পরীক্ষা দিন আর সবুজ ✓ পান');
  assert.equal(leftButton(c), 'ভুল 4 টি দিয়ে পরীক্ষা দিন');
  assert.equal(coverNote(c), ` · পরীক্ষায় সঠিক ${c.done}/${c.total}`);

  const third = [...second, exam(sc, c.left.map(id => ({ id })), () => 'correct')];
  c = coverage(t, s, answeredByTopic(third), pool40);
  assert.deepEqual(c, { total: all.length, done: all.length, left: [], wrong: 0, untouched: 0 });
  assert.equal(subDone(t, s, answeredByTopic(third), pool40), true);
  assert.equal(coverNote(c), '');

  const fourth = [...third, exam(sc, all.slice(7, 8), () => 'wrong')];
  c = coverage(t, s, answeredByTopic(fourth), pool40);
  assert.deepEqual(c.left, [all[7].id]);
  assert.equal(c.wrong, 1);
  assert.equal(subDone(t, s, answeredByTopic(fourth), pool40), false);

  const skippedLater = [...third, exam(sc, all.slice(7, 8), () => 'skipped')];
  assert.equal(subDone(t, s, answeredByTopic(skippedLater), pool40), true);
  assert.equal(subDone(t, s, answeredByTopic([...fourth].reverse()), pool40), false);
  assert.equal(subDone(t, s, answeredByTopic([...fourth, exam(null, all.slice(7, 8), () => 'correct')]), pool40), false);
  assert.equal(subDone(t, s, answeredByTopic([...fourth, exam({ topic: t, sub: '' }, all.slice(7, 8), () => 'correct')]), pool40), true);

  const onlySkips = [exam(sc, all, () => 'skipped')];
  c = coverage(t, s, answeredByTopic(onlySkips), pool40);
  assert.equal(c.untouched, all.length);
  assert.equal(c.wrong, 0);
  assert.equal(c.done, 0);
  assert.equal(leftButton(c), `বাকি ${all.length} টি দিয়ে পরীক্ষা দিন`);

  const legacyResult = { exam_id: 'custom', exam_title: scopeTitle(t, s), answers: all.map(q => ({ id: q.id, chosen: 2, correct_idx: 2 })) };
  assert.equal(subDone(t, s, answeredByTopic([legacyResult]), pool40), true);

  const oop = subsOf('oop');
  const oopDone = oop.map(x => exam({ topic: 'oop', sub: x }, gradableIn('oop', x), () => 'correct'));
  assert.equal(topicDone('oop', vis, answeredByTopic(oopDone), pool), true);
  const oopOneWrong = [...oopDone, exam({ topic: 'oop', sub: oop[0] }, gradableIn('oop', oop[0]).slice(0, 1), () => 'wrong')];
  assert.equal(topicDone('oop', vis, answeredByTopic(oopOneWrong), pool), false);
  assert.equal(coverage('oop', '', answeredByTopic(oopOneWrong), pool).wrong, 1);
  assert.equal(coverage('computer-networks', '', answeredByTopic(oopDone), pool).done, 0);
  assert.equal(coverage('computer-networks', '', answeredByTopic(oopDone), pool).untouched, coverage('computer-networks', '', new Map(), pool).total);

  for (const title of ['Database — x', 'Database — x (বাকি প্রশ্ন)']) assert.equal(leftTitle(title), L.leftTitle(title));
});

test('examList and topic counts match app.js', () => {
  const STATE = { settings: {}, results: [], practice: [] };
  const L = old(STATE);
  const vis = visibleBank(BANK, withDefaults({}));
  assert.deepEqual(examList(vis).map(([n, qs]) => [n, qs.length]), L.examList().map(([n, qs]: [string, unknown[]]) => [n, qs.length]));
  assert.deepEqual(topicCounts(vis), L.topics());
});

test('custom, practice-as-exam and quiz builders', () => {
  const pool = examPool(BANK);
  const hist = progress([], []);
  const c = customExam(['database', 'oop'], 10, pool, hist, rng('c'));
  assert.equal(c.id, 'custom');
  assert.equal(c.title, 'Custom: Database, OOP');
  assert.equal(c.questions.length, 10);
  assert.ok(c.questions.every(q => q.topic === 'database' || q.topic === 'oop'));
  const p = practiceAsExam('Database — সব প্রশ্ন', BANK.filter(q => q.topic === 'database'), { topic: 'database', sub: '' }, rng('p'));
  assert.ok(p.questions.every(q => q.answer !== null && q.options.length > 1));
  assert.deepEqual(p.scope, { topic: 'database', sub: '' });
  const base = quizBase(pool, 'previous', 'all', hist, []);
  assert.ok(base.every(q => q.source === 'previous'));
  const tree = quizTree(base);
  assert.ok(tree.every((x, i) => i === 0 || tree[i - 1][2] >= x[2]));
  const sel = new Set(tree[0][1].map(([s]) => tree[0][0] + '|' + s));
  const quiz = quizExam(base, sel, 'all', 5, 0.5, withDefaults({}), hist, rng('q'));
  assert.ok(quiz);
  assert.deepEqual(quiz!.marks, { correct: 1, wrong: -0.5 });
  assert.equal(quiz!.questions.length, 5);
  assert.equal(quizExam(base, new Set(), 'all', 5, 0, withDefaults({}), hist), null);
  assert.equal(quizBase(pool, 'all', 'fav', hist, [pool[0].id]).length, 1);
});
