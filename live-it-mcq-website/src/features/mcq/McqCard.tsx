import { memo, type ReactNode } from 'react';
import { Pill } from '@/components/Pill';
import { AnswerBlock, LETTERS, QuestionCard } from '@/components/QuestionCard';
import type { ImageSizes } from '@/data/types';
import { tn } from '@/lib/bn';
import { qStat } from '@/lib/history';
import { progressStore, useProgress } from '@/state/store';
import { useExplain } from './explain';
import { sizesFor } from './imageSizes';

export type CardQuestion = {
  id: string;
  topic?: string;
  q: string;
  options: string[];
  answer: number | null;
  answerText?: string;
  exams?: string[];
  hasExpl?: 1;
  conflict?: true;
};

export type Stat = { seen: number; correct: number; last: string | null };

export const statNow = (id: string): Stat => {
  const s = progressStore.getState();
  return qStat(id, s.results, s.practice);
};

/* app.js answerBlock(q) */
export function McqAnswer({ q, stat }: { q: CardQuestion; stat: Stat }) {
  const { open, busy } = useExplain();
  const has = q.answer !== null && q.answer !== undefined;
  const tags = (q.exams || []).map((e, i) => <Pill key={'e' + i}>{e}</Pill>);
  const chip = stat.seen
    ? <Pill key="chip" tone={stat.last === 'correct' ? 'ok' : 'warn'}>{`আপনি: ${stat.seen}× দেখেছেন · সঠিক ${stat.correct}× · শেষ: ${stat.last === 'correct' ? '✓' : '✗'}`}</Pill>
    : null;
  const pills = chip || tags.length ? <>{chip}{tags}</> : undefined;
  return (
    <AnswerBlock letter={has ? LETTERS[q.answer as number] : undefined} text={has ? q.options[q.answer as number] : undefined}
      answerText={q.answerText} onExplain={q.hasExpl ? () => open(q.id, q.topic || '') : undefined}
      explainBusy={busy === q.id}>
      {pills}
    </AnswerBlock>
  );
}

/* app.js card(q, n, extra) */
export const McqCard = memo(function McqCard({ q, n, selected, chosen, reveal, onSelect, locked, after, sizes, children, testID }: {
  q: CardQuestion; n: number; selected?: number | null; chosen?: number | null; reveal?: boolean;
  onSelect?: (i: number) => void; locked?: boolean; after?: ReactNode; sizes?: ImageSizes;
  children?: ReactNode; testID?: string;
}) {
  const starred = useProgress(s => s.bookmarks.includes(q.id));
  const toggle = useProgress(s => s.toggleBookmark);
  return (
    <QuestionCard n={n} question={q.q} options={q.options} topicLabel={q.topic ? tn(q.topic) : undefined} conflict={!!q.conflict}
      starred={starred} onToggleStar={() => toggle(q.id)}
      selected={selected} reveal={reveal} answer={q.answer} chosen={chosen} onSelect={onSelect} locked={locked}
      imageSizes={sizesFor(sizes, q.q, ...q.options)} after={after} testID={testID}>
      {children}
    </QuestionCard>
  );
});
