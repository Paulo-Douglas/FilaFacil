import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { border, colors, radius, typography } from '@shared/design-system/tokens';

export type BadgeVariant = 'success' | 'warning' | 'danger' | 'primary' | 'muted';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  icon?: ReactNode;
}

const variantStyles: Record<BadgeVariant, { backgroundColor: string; textColor: string; borderColor: string }> = {
  success: { backgroundColor: colors.successSoft, textColor: colors.success, borderColor: colors.success },
  warning: { backgroundColor: colors.warningSoft, textColor: colors.warningText, borderColor: colors.warning },
  danger: { backgroundColor: colors.dangerSoft, textColor: colors.danger, borderColor: colors.danger },
  primary: { backgroundColor: colors.primarySoft, textColor: colors.primary, borderColor: colors.primary },
  muted: { backgroundColor: colors.mutedSoft, textColor: colors.muted, borderColor: colors.border },
};

export function Badge({ label, variant = 'muted', icon }: BadgeProps) {
  const config = variantStyles[variant];

  return (
    <View
      accessibilityRole="text"
      style={[
        styles.badge,
        {
          backgroundColor: config.backgroundColor,
          borderColor: config.borderColor,
        },
      ]}
    >
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <Text style={[styles.label, { color: config.textColor }]}>{label.toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: border.thin,
    borderRadius: radius.badge,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  icon: {
    marginRight: 4,
  },
  label: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.badge,
    lineHeight: typography.lineHeight.badge,
    letterSpacing: typography.letterSpacing.badge,
  },
});
