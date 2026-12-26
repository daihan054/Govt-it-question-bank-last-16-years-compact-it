import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Button, TextLink } from '@/components/Button';
import { Row } from '@/components/Row';
import { Input } from '@/components/Input';
import { ListPage } from '@/components/ListPage';
import { Skeleton } from '@/components/Skeleton';
import { Muted, Txt } from '@/components/Txt';
import { cn } from '@/components/cn';
import { useJobList, type JobRow } from '@/features/mcq/jobs';
import { jobHref } from '@/features/mcq/routes';
import { H1, P } from '@/features/mcq/Blocks';

type Sort = 'date' | 'added';

const addedOn = (t: number) => {
  const d = new Date(t * 1000);
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
};

const counts = (j: JobRow) => [j.ids.length && `${j.ids.length} MCQ`, j.w.length && `${j.w.length} written`].filter(Boolean).join(' · ');

export default function Jobs() {
  const all = useJobList();
  const router = useRouter();
  const sort: Sort = useLocalSearchParams<{ sort?: string }>().sort === 'added' ? 'added' : 'date';
  const setSort = (s: Sort) => router.setParams({ sort: s === 'added' ? 'added' : undefined });
  const [find, setFind] = useState('');
  const list = useMemo(() => {
    const words = find.toLowerCase().split(/\s+/);
    const hits = (all ?? []).filter(j => words.every(w => j.name.toLowerCase().includes(w)));
    return sort === 'added' ? hits.map((j, i) => [j, i] as const).sort((a, b) => (b[0].added ?? 0) - (a[0].added ?? 0) || a[1] - b[1]).map(([j]) => j) : hits;
  }, [all, find, sort]);

  const header = (
    <>
      <H1>জব সল্যুশন</H1>
      <P>{all ? all.length : '…'} টি পরীক্ষা, {sort === 'added' ? 'সবশেষে bank-এ যোগ হওয়াটা আগে' : 'পরীক্ষার তারিখে নতুনটা আগে'}। bank-এ যতগুলো MCQ ও written প্রশ্ন আছে ততগুলোই দেখাবে।</P>
      <Row className="mt-1" testID="job-sort">
        <Button size="sm" variant={sort === 'date' ? 'primary' : 'default'} onPress={() => setSort('date')} testID="sort-date" aria-pressed={sort === 'date'}>পরীক্ষার তারিখ</Button>
        <Button size="sm" variant={sort === 'added' ? 'primary' : 'default'} onPress={() => setSort('added')} testID="sort-added" aria-pressed={sort === 'added'}>সাম্প্রতিক যোগ</Button>
      </Row>
      <Input testID="find" value={find} onChangeText={setFind} placeholder="যেমন: Bangladesh Bank, BPSC, 2025" className="my-2.5 w-full" />
      {!all && <View className="gap-3 rounded-xl border border-line bg-card p-4"><Skeleton /><Skeleton /><Skeleton /></View>}
    </>
  );

  return (
    <ListPage<JobRow>
      data={list}
      keyExtractor={j => j.name}
      header={header}
      renderItem={({ item, index }) => {
        const first = index === 0, last = index === list.length - 1;
        return (
          <View testID="job-row" className={cn('border-x border-line bg-card px-4', first && 'rounded-t-xl border-t pt-4', last && 'mb-3 rounded-b-xl border-b pb-4')}>
            <View className={cn('flex-row items-center gap-3 px-1.5 py-[7px]', 'border-b border-line')}>
              <View className="flex-1">
                <TextLink href={jobHref(item.name) as never}>{item.name}</TextLink>
                {sort === 'added' && item.added ? <Muted testID="job-added" className="text-[0.8rem]">{`যোগ হয়েছে ${addedOn(item.added)}`}</Muted> : null}
              </View>
              <Txt testID="job-count" className="min-w-[36px] text-right">{counts(item)}</Txt>
            </View>
          </View>
        );
      }}
      empty={all ? <View className="mb-3 rounded-xl border border-line bg-card p-4" /> : null}
    />
  );
}
