import { StyleSheet, Text } from 'react-native';
import { colors, typography } from '@shared/design-system/tokens';

interface SectionLabelProps {
  label: string;
}

export function SectionLabel({ label }: SectionLabelProps) {
  return <Text style={styles.label}>{label.toUpperCase()}</Text>;
}

const styles = StyleSheet.create({
  label: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    letterSpacing: typography.letterSpacing.badge,
    color: colors.muted,
    marginBottom: 12,
  },
});
