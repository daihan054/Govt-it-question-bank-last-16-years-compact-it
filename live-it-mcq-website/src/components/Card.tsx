import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import { leftButton, leftNote } from '@/lib/exam';
import { Button } from './Button';
import { ProgressBar } from './ProgressBar';
import { Row } from './Row';
import { cn } from './cn';
import { Txt } from './Txt';

export function Card({ className, children, ...rest }: ViewProps & { className?: string; children?: ReactNode }) {
  return <View className={cn('mb-3 rounded-xl border border-line bg-card p-4', className)} testID="card" {...rest}>{children}</View>;
}

export interface CoverCount {
  total: number;
  done: number;
  left: number;
  wrong?: number;
}

/* app.css .scopehist: green once every question of the scope was last answered correctly in an exam, a plain card (.part) until then */
export function CoverBox({ full, children, testID = 'scopehist' }: { full: boolean; children: ReactNode; testID?: string }) {
  return (
    <View className={cn('mb-2.5 gap-2 rounded-xl border px-3.5 py-2.5', full ? 'border-ok bg-okbg' : 'border-line bg-card')}
      testID={testID}>
      {children}
    </View>
  );
}

export function CoverMeter({ label, cover }: { label: ReactNode; cover: CoverCount }) {
  const full = !cover.left, tone = full ? 'text-ok' : 'text-ink';
  const pct = cover.total ? Math.round((cover.done / cover.total) * 100) : 0;
  return (
    <>
      <Row between>
        <Txt b tone={tone} testID="cover-label">{label}</Txt>
        <Txt tone={tone}>{pct}%</Txt>
      </Row>
      <ProgressBar value={pct / 100} fill={full ? 'bg-ok' : 'bg-blue'} testID="cover-meter" />
    </>
  );
}

/* app.js scopeHistory(sc): how many of this list's questions were last answered correctly in its exams, an exam of the
   wrong and untouched rest, and its exam history. cover is null while pool.json loads. */
export function ScopeHistory({ cover, count, onLeft, onDelete, label = 'এখানকার exam history মুছুন' }: {
  cover: CoverCount | null; count: number; onLeft?: () => void; onDelete: () => void; label?: string;
}) {
  if (!count && !cover?.done && !cover?.wrong) return null;
  const full = !cover || !cover.left, tone = full ? 'text-ok' : 'text-ink';
  const split = { wrong: cover?.wrong ?? 0, untouched: cover ? cover.left - (cover.wrong ?? 0) : 0 };
  return (
    <CoverBox full={full}>
      {cover && (
        <CoverMeter cover={cover}
          label={cover.left ? `পরীক্ষায় সঠিক উত্তর দিয়েছেন ${cover.done}/${cover.total} টি প্রশ্নে` : `✓ সব ${cover.total} টি প্রশ্নের সঠিক উত্তর দিয়েছেন`} />
      )}
      {cover && cover.left > 0 && (
        <Row between>
          <Txt testID="leftNote">{leftNote(split)}</Txt>
          <Button variant="primary" testID="leftExam" onPress={onLeft}>{leftButton(split)}</Button>
        </Row>
      )}
      {count > 0 && (
        <Row between>
          <Txt tone={tone}>এখানে {count} বার পরীক্ষা দিয়েছেন</Txt>
          <Button variant="danger" testID="delScope" onPress={onDelete} className="bg-card">{label}</Button>
        </Row>
      )}
    </CoverBox>
  );
}
