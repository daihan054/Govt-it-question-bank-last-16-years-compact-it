import { Pressable } from 'react-native';
import { cn } from './cn';
import { Txt } from './Txt';

export function Star({ on, onPress, title = 'পছন্দের তালিকা' }: { on?: boolean; onPress?: () => void; title?: string }) {
  return (
    <Pressable onPress={onPress} accessibilityLabel={title} role="button" aria-pressed={!!on} testID="star"
      className="px-1 transition-transform duration-150 active:scale-90 web:cursor-pointer">
      <Txt size="text-[1.2rem]" tone={on ? 'text-[#f5a300]' : 'text-mut'} className={cn('transition-colors duration-200')} testID="star-text">★</Txt>
    </Pressable>
  );
}
