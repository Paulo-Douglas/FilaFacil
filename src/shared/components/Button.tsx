import type { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { border, colors, radius, shadow, touchTarget, typography } from '@shared/design-system/tokens';
import { HardShadow } from './HardShadow';

export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

const variantConfig: Record<ButtonVariant, { backgroundColor: string; textColor: string; borderColor: string }> = {
  primary: { backgroundColor: colors.primary, textColor: colors.white, borderColor: colors.ink },
  secondary: { backgroundColor: colors.card, textColor: colors.ink, borderColor: colors.ink },
  success: { backgroundColor: colors.success, textColor: colors.white, borderColor: colors.ink },
  danger: { backgroundColor: colors.danger, textColor: colors.white, borderColor: colors.ink },
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  icon,
  style,
  accessibilityLabel,
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const config = variantConfig[variant];
  const backgroundColor = isDisabled ? colors.disabled : config.backgroundColor;
  const textColor = isDisabled ? colors.white : config.textColor;

  return (
    <HardShadow offset={shadow.button} radius={radius.button} borderColor={colors.ink} style={style}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        disabled={isDisabled}
        onPress={onPress}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor, opacity: pressed && !isDisabled ? 0.9 : 1 },
        ]}
      >
        {loading ? (
          <ActivityIndicator color={textColor} />
        ) : (
          <View style={styles.content}>
            {icon ? <View style={styles.icon}>{icon}</View> : null}
            <Text style={[styles.label, { color: textColor }]}>{label}</Text>
          </View>
        )}
      </Pressable>
    </HardShadow>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: touchTarget.button,
    borderRadius: radius.button,
    borderWidth: border.width,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: 8,
  },
  label: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
  },
});
