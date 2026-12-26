import { useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { Button } from '@/components/Button';
import { Row } from '@/components/Row';
import { useIdMaps, useQuestionsByIds } from '@/features/mcq/data';
import { useJobList, type JobRow } from '@/features/mcq/jobs';
import { PracticeView } from '@/features/mcq/PracticeView';
import { jobHref, joinParam } from '@/features/mcq/routes';
import { useAnswersOf, useWrittenByIds } from '@/features/written/data';
import { WrittenReadView } from '@/features/written/ListScreens';
import { WrittenPractice } from '@/features/written/WrittenPractice';

type Part = 'mcq' | 'written' | 'practice';

/* One exam: its MCQs as a practice page, its written questions in read mode (?part=written) or one by one (?part=practice). */
export default function JobScreen() {
  const { name: raw, part } = useLocalSearchParams<{ name: string[]; part?: string }>();
  const name = joinParam(raw);
  const all = useJobList();
  const job = useMemo(() => (all ? all.find(j => j.name === name || !!j.aka?.includes(name)) ?? { name, ids: [], w: [] } : null), [all, name]);
  const shown: Part = !job || !job.w.length ? 'mcq'
    : part === 'practice' ? 'practice'
    : part === 'written' || !job.ids.length ? 'written' : 'mcq';
  const title = job ? job.name : name;
  if (shown === 'mcq') return <JobMcq name={title} job={job} />;
  return <JobWritten key={shown} name={title} job={job!} practice={shown === 'practice'} />;
}

function Parts({ job, on }: { job: JobRow; on: Part }) {
  const href = jobHref(job.name);
  return (
    <Row className="my-2.5" testID="job-parts">
      {job.ids.length > 0 && <Button variant={on === 'mcq' ? 'primary' : 'default'} href={href as never} testID="part-mcq">{`MCQ (${job.ids.length})`}</Button>}
      <Button variant={on === 'written' ? 'primary' : 'default'} href={`${href}?part=written` as never} testID="part-written">{`Written — পড়ার মোড (${job.w.length})`}</Button>
      <Button variant={on === 'practice' ? 'primary' : 'default'} href={`${href}?part=practice` as never} testID="part-practice">Written প্র্যাকটিস</Button>
    </Row>
  );
}

function JobMcq({ name, job }: { name: string; job: JobRow | null }) {
  const maps = useIdMaps();
  const list = useQuestionsByIds(job ? job.ids : null, maps?.mcq ?? null);
  return <PracticeView title={name} list={list} top={job && job.w.length ? <Parts job={job} on="mcq" /> : undefined} />;
}

function JobWritten({ name, job, practice }: { name: string; job: JobRow; practice: boolean }) {
  const list = useWrittenByIds(job.w);
  const answers = useAnswersOf(practice || !list ? undefined : list.map(q => q.topic));
  if (practice) return <WrittenPractice title={`${name} — written`} list={list} top={<Parts job={job} on="practice" />} />;
  const ready = !!list && (answers.isSuccess || answers.isError);
  return (
    <WrittenReadView title={name} list={list} answers={ready ? answers.data ?? {} : undefined} topicPill
      top={<Parts job={job} on="written" />} />
  );
}
