import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { border, colors, spacing, touchTarget, typography } from '@shared/design-system/tokens';

interface ProfileRowProps {
  icon: ReactNode;
  label: string;
  onPress: () => void;
  danger?: boolean;
  showChevron?: boolean;
  showDivider?: boolean;
}

/** Linha da lista de opções do perfil, com ícone, texto e seta opcional. */
export function ProfileRow({
  icon,
  label,
  onPress,
  danger = false,
  showChevron = true,
  showDivider = false,
}: ProfileRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        showDivider ? styles.divider : null,
        pressed ? styles.pressed : null,
      ]}
    >
      <View style={styles.icon}>{icon}</View>
      <Text style={[styles.label, danger ? styles.dangerLabel : null]}>{label}</Text>
      {showChevron ? <ChevronRight size={20} color={colors.muted} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: touchTarget.min + 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  divider: {
    borderBottomWidth: border.thin,
    borderBottomColor: colors.border,
  },
  pressed: {
    opacity: 0.7,
  },
  icon: {
    width: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    flex: 1,
    fontFamily: typography.fontFamily.semibold,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.ink,
  },
  dangerLabel: {
    color: colors.danger,
  },
});
