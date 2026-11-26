import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@shared/design-system/tokens';

export function DashboardLoading() {
  return (
    <View accessibilityRole="text" style={styles.container}>
      <ActivityIndicator color={colors.primary} size="large" />
      <Text style={styles.text}>Carregando…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  text: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.size.label,
    lineHeight: typography.lineHeight.label,
    color: colors.muted,
  },
});
