import { useRef, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { Button } from './Button';
import { cn } from './cn';
import { Markdown } from './Markdown';
import type { ImageSizes } from './markdownRender';
import { Pill } from './Pill';
import { Row } from './Row';
import { Star } from './Star';
import { Txt } from './Txt';

export const LETTERS = ['ক', 'খ', 'গ', 'ঘ', 'ঙ'];

export type OptionState = 'sel' | 'right' | 'wrong' | undefined;

const OPT_BOX: Record<NonNullable<OptionState> | 'none', string> = {
  none: 'border-line bg-card',
  sel: 'border-blue bg-soft',
  right: 'border-ok bg-okbg',
  wrong: 'border-no bg-nobg',
};

export function OptionButton({ letter, text, state, onPress, disabled, imageSizes, testID = 'opt' }: {
  letter: string; text: string; state?: OptionState; onPress?: () => void; disabled?: boolean; imageSizes?: ImageSizes; testID?: string;
}) {
  const sel = state === 'sel';
  return (
    <Pressable onPress={onPress} disabled={disabled} role="button" testID={testID}
      aria-pressed={sel} aria-label={`${letter}) ${text}`}
      className={cn('mt-2 w-full flex-row items-start gap-2.5 rounded-[10px] border px-3 py-2',
        'transition-[background-color,border-color,transform] duration-200 active:scale-[0.99]',
        disabled ? 'web:cursor-default' : 'web:cursor-pointer', OPT_BOX[state ?? 'none'])}>
      <View testID={`${testID}-dot`}
        className={cn('h-6 w-6 flex-none items-center justify-center rounded-full border-2 transition-colors duration-200',
          sel ? 'border-ink bg-ink' : 'border-mut')}>
        <Txt size="text-[0.8rem]" tone={sel ? 'text-card' : 'text-ink'} className="leading-[20px]">{letter}</Txt>
      </View>
      <View className="min-w-0 flex-1"><Markdown text={text} variant="opt" imageSizes={imageSizes} /></View>
    </Pressable>
  );
}

export function optionState(i: number, { selected, answer, chosen, reveal }: {
  selected?: number | null; answer?: number | null; chosen?: number | null; reveal?: boolean;
}): OptionState {
  if (reveal) return i === answer ? 'right' : i === chosen ? 'wrong' : undefined;
  return selected === i ? 'sel' : undefined;
}

export function Reveal({ children, animate }: { children: ReactNode; animate?: boolean }) {
  return <View className={animate ? 'lm-reveal' : undefined}>{children}</View>;
}

function useAppeared(id: string, present: boolean) {
  const seen = useRef({ id, present });
  if (seen.current.id !== id) seen.current = { id, present };
  return present && !seen.current.present;
}

export function AnswerBlock({ letter, text, answerText, onExplain, explainBusy, children }: {
  letter?: string; text?: string; answerText?: string; onExplain?: () => void; explainBusy?: boolean; children?: ReactNode;
}) {
  return (
    <View className="mt-2.5 rounded-r-lg border-l-[3px] border-blue bg-soft px-3 py-2.5" testID="expl">
      <Txt><Txt b>সঠিক উত্তর:</Txt>{letter ? ` ${letter})` : ''}</Txt>
      <Markdown text={letter ? text : answerText || '—'} variant="expl" />
      {(onExplain || children) && (
        <Row className="mt-2">
          {onExplain && <Button variant="expl" onPress={onExplain} disabled={explainBusy} testID="expl-btn">📖 ব্যাখ্যা দেখুন</Button>}
          {children}
        </Row>
      )}
    </View>
  );
}

export type QuestionCardProps = {
  n: number;
  question: string;
  options: string[];
  topicLabel?: string;
  conflict?: boolean;
  starred?: boolean;
  onToggleStar?: () => void;
  selected?: number | null;
  reveal?: boolean;
  answer?: number | null;
  chosen?: number | null;
  onSelect?: (i: number) => void;
  locked?: boolean;
  imageSizes?: ImageSizes;
  after?: ReactNode;
  children?: ReactNode;
  testID?: string;
};

export function QuestionCard({
  n, question, options, topicLabel, conflict, starred, onToggleStar,
  selected, reveal, answer, chosen, onSelect, locked, imageSizes, after, children, testID = 'q',
}: QuestionCardProps) {
  const animateAfter = useAppeared(question, !!after);
  return (
    <View className="mb-3 rounded-xl border border-line bg-card p-4" testID={testID}>
      <View className="mb-2 flex-row flex-wrap justify-between gap-2">
        <Row>
          <Txt b>প্রশ্ন {n}</Txt>
          {topicLabel ? <Pill>{topicLabel}</Pill> : null}
          {conflict ? <Pill tone="warn">⚠ দুই জায়গায় দুই রকম উত্তর, যাচাই করুন</Pill> : null}
        </Row>
        <Row>
          {onToggleStar && <Star on={starred} onPress={onToggleStar} />}
        </Row>
      </View>
      <Markdown text={question} imageSizes={imageSizes} />
      {options.map((o, i) => (
        <OptionButton key={i} letter={LETTERS[i] ?? String(i + 1)} text={o} imageSizes={imageSizes}
          state={optionState(i, { selected, answer, chosen, reveal })}
          disabled={locked || !onSelect} onPress={onSelect ? () => onSelect(i) : undefined} testID={`${testID}-opt${i}`} />
      ))}
      {after ? <Reveal animate={animateAfter}>{after}</Reveal> : null}
      {children}
    </View>
  );
}
