import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Page } from '@/components/Page';
import { ProgressBar } from '@/components/ProgressBar';
import { Row } from '@/components/Row';
import { StatTiles } from '@/components/StatTiles';
import { Table, Td, Tr } from '@/components/Table';
import { B, Txt } from '@/components/Txt';
import { useImageSizes } from '@/data/queries';
import { tn } from '@/lib/bn';
import { fmtTime } from '@/lib/dates';
import { resultPct, resultTopics } from '@/lib/exam';
import type { AnswerStatus, Result } from '@/state/types';
import { useProgress, useSettings } from '@/state/store';
import { useIdMaps, useQuestionsByIds } from '@/features/mcq/data';
import { RetryCard } from '@/features/mcq/RetryCard';
import { ExplainProvider } from '@/features/mcq/explain';
import { McqAnswer, McqCard, statNow, type CardQuestion } from '@/features/mcq/McqCard';
import { useProgressive } from '@/features/mcq/useProgressive';
import { H1, P } from '@/features/mcq/Blocks';

type F = AnswerStatus | 'all';
const FILTERS: [F, string][] = [['wrong', 'ভুল'], ['skipped', 'বাদ'], ['correct', 'সঠিক'], ['all', 'সব']];

export default function ResultScreen() {
  const { file } = useLocalSearchParams<{ file: string }>();
  const router = useRouter();
  const hydrated = useProgress(s => s.hydrated);
  const res = useProgress(s => s.results.find(r => r.file === file));
  useEffect(() => { if (hydrated && !res) router.replace('/results'); }, [hydrated, res, router]);
  if (!res) return null;
  return <ExplainProvider><ResultView res={res} /></ExplainProvider>;
}

function ResultView({ res }: { res: Result }) {
  const cut = +useSettings().cut;
  const sizes = useImageSizes().data;
  const maps = useIdMaps();
  const ids = useMemo(() => res.answers.map(a => a.id), [res]);
  const now = useQuestionsByIds(ids, maps?.mcq ?? null);
  const byId = useMemo(() => new Map((now ?? []).map(q => [q.id, q])), [now]);
  const [filter, setFilter] = useState<F>(res.wrong ? 'wrong' : 'all');

  const pct = resultPct(res);
  const list = res.answers.filter(a => filter === 'all' || a.status === filter).map(a => {
    const n = byId.get(a.id);
    const q: CardQuestion = {
      id: a.id, topic: a.topic, q: a.q || n?.q || '(প্রশ্নটি আর bank-এ নেই)', options: a.options || n?.options || [],
      answer: a.correct_idx, hasExpl: n?.hasExpl, exams: n?.exams,
    };
    return { a, q };
  });
  const { limit } = useProgressive(list.length, filter);

  return (
    <Page>
      <Card>
        <H1>{res.exam_title}</H1>
        <P>{new Date(res.submitted_at).toLocaleString()}{res.auto_submitted ? ' · সময় শেষে auto submit' : ''}</P>
        <StatTiles items={[
          { value: `${res.score}/${res.max_score}`, label: 'নম্বর' },
          { value: res.correct, label: 'সঠিক' },
          { value: res.wrong, label: 'ভুল' },
          { value: res.skipped, label: 'বাদ' },
          { value: fmtTime(res.time_used_sec), label: 'সময়' },
        ]} />
        <Txt testID="target"><B>{pct >= cut ? '✅ Target পূরণ হয়েছে' : '❌ Target থেকে পিছিয়ে'}</B> — আপনি {pct}%, target {cut}%</Txt>
      </Card>
      <RetryCard res={res} byId={byId} />
      <Card>
        <H1 level={2}>Topic অনুযায়ী (দুর্বলটা আগে)</H1>
        <Table>
          {resultTopics(res).map(([t, v]) => (
            <Tr key={t}>
              <Td>{tn(t)}</Td>
              <Td>{`${v.ok}/${v.n}`}</Td>
              <Td><ProgressBar value={v.ok / v.n} /></Td>
            </Tr>
          ))}
        </Table>
      </Card>
      <Row className="mb-2.5">
        {FILTERS.map(([f, label]) => (
          <Button key={f} testID={`rf-${f}`} variant={filter === f ? 'primary' : 'default'} onPress={() => setFilter(f)}>{label}</Button>
        ))}
      </Row>
      {list.length ? list.slice(0, limit).map(({ a, q }, i) => (
        <McqCard key={a.id + '-' + a.n} q={q} n={a.n} sizes={sizes} reveal chosen={a.chosen} locked testID={`q${i}`}
          after={<McqAnswer q={q} stat={statNow(q.id)} />} />
      )) : <P>কিছু নেই।</P>}
    </Page>
  );
}
