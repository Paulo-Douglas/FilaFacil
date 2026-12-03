import { CloudOff } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { border, colors, radius, spacing, typography } from '@shared/design-system/tokens';

interface SavedDataNoticeProps {
  /** Hora já formatada, ex.: "14:32". */
  savedAtLabel: string;
}

/** Aviso de que a tela mostra dados locais porque a API não respondeu. */
export function SavedDataNotice({ savedAtLabel }: SavedDataNoticeProps) {
  return (
    <View accessibilityRole="alert" style={styles.container}>
      <CloudOff size={20} color={colors.warningText} />
      <Text style={styles.message}>Dados salvos em {savedAtLabel}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.warningSoft,
    borderWidth: border.thin,
    borderColor: colors.warning,
    borderRadius: radius.input,
    padding: spacing.sm,
  },
  message: {
    flex: 1,
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.warningText,
  },
});
