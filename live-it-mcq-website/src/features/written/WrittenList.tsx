import { useRef, useState } from 'react';
import type { ScrollViewInstance } from 'react-native';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Details } from '@/components/Details';
import { TextArea } from '@/components/Input';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { Row } from '@/components/Row';
import { SkeletonCard } from '@/components/Skeleton';
import { Star } from '@/components/Star';
import { B, Heading, Muted, Txt } from '@/components/Txt';
import type { WrittenQuestion } from '@/data/types';
import { tn } from '@/lib/bn';
import { GRADES } from '@/lib/written';
import type { Grade } from '@/state/types';
import { progressStore, useProgress } from '@/state/store';
import { modelAnswer, useWrittenProg } from './data';
import { AskedPill, Expl, QBox, QHead } from './ui';
import { WMarkdown } from './WMarkdown';

const SIZE = 20;

/* A topic's written questions as one list, 20 a page, like the MCQ practice page. Under each question a collapsed
   block holds the attempt (draft), the model answer and the self-grade; grading opens the next one, and the answer
   can be hidden again with the button under it. */
export function WrittenList({ title, list }: { title: string; list: WrittenQuestion[] | undefined }) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<Set<string>>(() => new Set());
  const [graded, setGraded] = useState<Record<string, Grade>>({});
  const scroll = useRef<ScrollViewInstance>(null);
  const cards = useRef<Record<string, unknown>>({});
  const prog = useWrittenProg();
  const marked = useProgress(s => s.bookmarks);
  const drafts = useProgress(s => s.drafts);

  if (!list) {
    return (
      <Page>
        <Heading className="block">{title}</Heading>
        <SkeletonCard options={0} />
        <SkeletonCard options={0} />
      </Page>
    );
  }

  const pages = Math.max(1, Math.ceil(list.length / SIZE));
  const part = list.slice(page * SIZE, (page + 1) * SIZE);

  const setOne = (id: string, on: boolean) => setOpen(s => {
    const next = new Set(s);
    if (on) next.add(id);
    else next.delete(id);
    return next;
  });
  const goPage = (p: number, openFirst = false) => {
    setPage(p);
    setOpen(openFirst ? new Set([list[p * SIZE].id]) : new Set());
    scroll.current?.scrollTo({ y: 0, animated: false });
  };
  const reveal = async (q: WrittenQuestion) => {
    setBusy(s => new Set(s).add(q.id));
    const text = await modelAnswer(q);
    setAnswers(a => ({ ...a, [q.id]: text }));
    setBusy(s => { const next = new Set(s); next.delete(q.id); return next; });
  };
  const scrollTo = (id: string) => setTimeout(() => {
    const el = cards.current[id] as unknown as HTMLElement | null;
    if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 30);
  const hide = (q: WrittenQuestion) => {
    setAnswers(a => { const rest = { ...a }; delete rest[q.id]; return rest; });
    scrollTo(q.id);
  };
  /* close this question's block and open the next one's, on the next page when this was the last */
  const next = (k: number) => {
    const at = page * SIZE + k;
    setOne(list[at].id, false);
    if (k + 1 < part.length) {
      const id = part[k + 1].id;
      setOne(id, true);
      scrollTo(id);
    } else if (page + 1 < pages) goPage(page + 1, true);
  };
  const grade = (q: WrittenQuestion, k: number, g: Grade) => {
    progressStore.getState().gradeWritten(q.id, g);
    setGraded(s => ({ ...s, [q.id]: g }));
    next(k);
  };

  return (
    <Page scrollRef={scroll}>
      <Heading className="block">{title}</Heading>
      <Muted className="block">{list.length} টি প্রশ্ন · প্রতিটার নিচের "উত্তর লিখুন ও দেখুন" খুলে আগে নিজে চেষ্টা করুন</Muted>
      {part.length ? part.map((q, k) => {
        const n = page * SIZE + k + 1;
        const h = prog.get(q.id);
        const now = graded[q.id];
        const text = answers[q.id];
        return (
          <View key={q.id} ref={r => { cards.current[q.id] = r; }}>
            <QBox testID={`wq${k}`} className="mt-3">
              <QHead>
                <Row className="shrink content-center">
                  <B>প্রশ্ন {n}</B>
                  <Pill>{tn(q.topic)}</Pill>
                  {q.sub ? <Pill>{q.sub}</Pill> : null}
                  <AskedPill asked={q.asked} />
                  {now ? <Pill tone={now === 'ok' ? 'ok' : 'warn'}>এখন: {GRADES[now]}</Pill>
                    : h && h.grade ? <Pill tone={h.grade === 'ok' ? 'ok' : 'warn'}>গতবার: {GRADES[h.grade]}</Pill> : null}
                </Row>
                <Star on={marked.includes(q.id)} onPress={() => progressStore.getState().toggleBookmark(q.id)} />
              </QHead>
              <WMarkdown text={q.q} />
              <Details boxed summary="✍️ উত্তর লিখুন ও দেখুন" open={open.has(q.id)} onToggle={on => setOne(q.id, on)} testID={`wans${k}`}>
                <Muted className="mt-2 block">আগে নিজে উত্তরটা লেখার চেষ্টা করুন — খাতায়, অথবা মূল পয়েন্টগুলো এখানে টুকে রাখুন।</Muted>
                <TextArea rows={5} testID={`draft${k}`} defaultValue={(drafts || {})[q.id] || ''}
                  placeholder="আপনার উত্তর বা মূল পয়েন্ট (না লিখলেও চলবে)"
                  onChangeText={t => progressStore.getState().saveDraft(q.id, t)} />
                {text === undefined && (
                  <Row className="mt-[19px]">
                    <Button variant="primary" onPress={() => reveal(q)} disabled={busy.has(q.id)} testID={`show${k}`}>
                      {busy.has(q.id) ? 'আসছে…' : 'উত্তর দেখুন'}
                    </Button>
                  </Row>
                )}
                {text !== undefined && (
                  <View className="lm-reveal" testID={`model${k}`}>
                    <Expl>
                      <Txt b>মডেল উত্তর</Txt>
                      <WMarkdown text={text} variant="expl" />
                      <Row>{(q.exams || []).map((e, j) => <Pill key={j}>{e}</Pill>)}</Row>
                    </Expl>
                    <Card className="mt-2.5">
                      <Txt b>নিজেকে সৎভাবে নম্বর দিন</Txt>
                      <Muted>এটাই ঠিক করে প্রশ্নটা কবে আবার ফিরে আসবে।</Muted>
                      <Row testID={`gbtns${k}`}>
                        {(Object.entries(GRADES) as [Grade, string][]).map(([g, label]) => (
                          <Button key={g} onPress={() => grade(q, k, g)} testID={`g${k}-${g}`}>{label}</Button>
                        ))}
                      </Row>
                    </Card>
                    <Row className="mt-2.5">
                      <Button onPress={() => hide(q)} testID={`hide${k}`}>▲ উত্তর লুকান</Button>
                    </Row>
                  </View>
                )}
              </Details>
            </QBox>
          </View>
        );
      }) : <Muted className="mt-3 block">এখানে কোনো প্রশ্ন নেই।</Muted>}
      {pages > 1 && (
        <Row between>
          <Button testID="prev" disabled={!page} onPress={() => goPage(page - 1)} className={!page ? 'opacity-60' : undefined}>← আগের</Button>
          <Txt testID="pageno">{page + 1} / {pages}</Txt>
          <Button testID="next" disabled={page + 1 >= pages} onPress={() => goPage(page + 1)} className={page + 1 >= pages ? 'opacity-60' : undefined}>পরের →</Button>
        </Row>
      )}
    </Page>
  );
}
