import type { PropsWithChildren } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { border, colors, radius, shadow, spacing } from '@shared/design-system/tokens';
import { HardShadow } from './HardShadow';

interface BubbleCardProps extends PropsWithChildren {
  highlightColor?: string;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
}

export function BubbleCard({ children, highlightColor, style, contentStyle }: BubbleCardProps) {
  const strokeColor = highlightColor ?? colors.ink;

  return (
    <HardShadow
      offset={shadow.card}
      radius={radius.card}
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
    borderRadius: radius.card,
    borderWidth: border.width,
    borderColor: colors.ink,
    padding: spacing.xl,
  },
});
