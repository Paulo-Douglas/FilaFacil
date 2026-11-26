import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { border, colors, radius, typography } from '@shared/design-system/tokens';

interface StatTileProps {
  icon: ReactNode;
  value: string;
  label: string;
}

export function StatTile({ icon, value, label }: StatTileProps) {
  return (
    <View style={styles.tile}>
      <View style={styles.icon}>{icon}</View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    backgroundColor: colors.card,
    borderWidth: border.width,
    borderColor: colors.ink,
    borderRadius: radius.cardSm,
    padding: 12,
  },
  icon: {
    marginBottom: 8,
  },
  value: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.h2,
    lineHeight: typography.lineHeight.h2,
    color: colors.ink,
  },
  label: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.muted,
    marginTop: 4,
  },
});
