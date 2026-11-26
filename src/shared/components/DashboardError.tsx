import { AlertCircle } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { border, colors, radius, spacing, typography } from '@shared/design-system/tokens';
import { Button } from './Button';

interface DashboardErrorProps {
  message: string;
  onRetry: () => void;
}

export function DashboardError({ message, onRetry }: DashboardErrorProps) {
  return (
    <View style={styles.container}>
      <View accessibilityRole="alert" style={styles.alert}>
        <AlertCircle size={20} color={colors.danger} />
        <Text style={styles.message}>{message}</Text>
      </View>
      <View style={styles.action}>
        <Button label="Tentar de novo" onPress={onRetry} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  alert: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xs,
    backgroundColor: colors.dangerSoft,
    borderWidth: border.thin,
    borderColor: colors.danger,
    borderRadius: radius.input,
    padding: spacing.sm,
  },
  message: {
    flex: 1,
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.danger,
  },
  action: {
    marginTop: spacing.md,
  },
});
