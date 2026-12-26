import { Link, type Href } from 'expo-router';
import { useRef, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { cn } from './cn';
import { Txt } from './Txt';

export function DoneBadge({ animate }: { animate?: boolean }) {
  return (
    <View pointerEvents="none" testID="tile-badge"
      className={cn('absolute right-2.5 top-2 h-[22px] w-[22px] items-center justify-center rounded-full bg-ok', animate && 'lm-pop')}>
      <Txt b size="text-[0.8rem]" tone="text-white" className="leading-[22px]">✓</Txt>
    </View>
  );
}

/* a tile whose questions are partly answered in exams: the share answered, until DoneBadge replaces it */
export function ProgressBadge({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(99, Math.round(value * 100)));
  return (
    <View pointerEvents="none" testID="tile-progress"
      className="absolute right-2.5 top-2 h-[22px] flex-row items-center gap-1 rounded-full border border-warn bg-card px-2">
      <View className="h-[7px] w-[7px] rounded-full bg-warn" />
      <Txt b size="text-[0.72rem]" tone="text-warn" className="leading-[20px]">{pct}%</Txt>
    </View>
  );
}

export type TileProps = {
  title: ReactNode;
  note?: ReactNode;
  href?: Href;
  onPress?: () => void;
  done?: boolean;
  doneLabel?: string;
  progress?: number | null; /* 0..1: shown as ProgressBadge while not done */
  progressLabel?: string;
  children?: ReactNode;
  testID?: string;
};

export function Tile({
  title, note, href, onPress, done, doneLabel = 'সব প্রশ্নের সঠিক উত্তর দেওয়া হয়েছে', progress = null,
  progressLabel = 'পরীক্ষা চলছে: কিছু প্রশ্ন ভুল বা বাকি', children, testID = 'tile',
}: TileProps) {
  const mountedDone = useRef(done).current;
  const partial = !done && progress !== null;
  const body = (
    <Pressable onPress={onPress} testID={testID} accessibilityHint={done ? doneLabel : partial ? progressLabel : undefined}
      className={cn('relative rounded-xl border bg-card p-4 transition-[border-color,transform] duration-150 active:scale-[0.985]',
        done ? 'border-ok' : 'border-line hover:border-blue')}>
      <Txt b className={done ? 'pr-[26px]' : partial ? 'pr-[62px]' : undefined} testID={`${testID}-title`}>{title}</Txt>
      {note !== undefined && <Txt size="text-[0.8333rem]" tone="text-mut" className="leading-[1.55rem]" testID={`${testID}-note`}>{note}</Txt>}
      {children}
      {done ? <DoneBadge animate={!mountedDone} /> : partial ? <ProgressBadge value={progress} /> : null}
    </Pressable>
  );
  return href ? <Link href={href} asChild>{body}</Link> : body;
}
