import type { PropsWithChildren } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { border, colors, radius, shadow, spacing } from '@shared/design-system/tokens';
import { HardShadow } from './HardShadow';

interface BubbleCardSmProps extends PropsWithChildren {
  highlightColor?: string;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
}

export function BubbleCardSm({ children, highlightColor, style, contentStyle }: BubbleCardSmProps) {
  const strokeColor = highlightColor ?? colors.ink;

  return (
    <HardShadow
      offset={shadow.small}
      radius={radius.cardSm}
      borderColor={strokeColor}
      style={style}
      contentStyle={[styles.content, contentStyle]}
    >
      {children}
    </HardShadow>
  );
}

const styles = StyleSheet.create({
  content: {
    backgroundColor: colors.card,
    borderRadius: radius.cardSm,
    borderWidth: border.width,
    borderColor: colors.ink,
    padding: spacing.md,
  },
});
