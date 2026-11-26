import type { PropsWithChildren } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { border, colors, radius } from '@shared/design-system/tokens';

interface HardShadowProps extends PropsWithChildren {
  offset?: number;
  radius?: number;
  borderColor?: string;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
}

export function HardShadow({
  children,
  offset = 6,
  radius: cornerRadius = radius.card,
  borderColor = colors.ink,
  style,
  contentStyle,
}: HardShadowProps) {
  return (
    <View style={[styles.wrapper, { paddingBottom: offset, paddingRight: offset }, style]}>
      <View
        pointerEvents="none"
        style={[
          styles.shadowLayer,
          {
            top: offset,
            left: offset,
            borderRadius: cornerRadius,
            borderColor,
            backgroundColor: borderColor,
          },
        ]}
      />
      <View
        style={[
          styles.content,
          {
            borderRadius: cornerRadius,
            borderColor,
          },
          contentStyle,
        ]}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
  },
  shadowLayer: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderWidth: border.width,
  },
  content: {
    borderWidth: border.width,
    backgroundColor: colors.card,
  },
});
