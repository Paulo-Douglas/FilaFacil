import { RefreshCw } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { border, colors, radius, spacing, typography } from '@shared/design-system/tokens';
import { BubbleCardSm } from './BubbleCardSm';
import { Button } from './Button';

interface QueueCodeCardProps {
  code: string;
  onRegenerate: () => void;
  isRegenerating: boolean;
  disabled?: boolean;
}

/** Código de entrada da fila em destaque, com a troca por um novo. */
export function QueueCodeCard({ code, onRegenerate, isRegenerating, disabled }: QueueCodeCardProps) {
  return (
    <BubbleCardSm>
      <View style={styles.codeBlock}>
        <Text style={styles.caption}>CÓDIGO DA FILA</Text>
        <Text
          accessibilityRole="text"
          accessibilityLabel={`Código da fila: ${code.split('').join(' ')}`}
          adjustsFontSizeToFit
          numberOfLines={1}
          selectable
          style={styles.code}
        >
          {code}
        </Text>
      </View>
      <Text style={styles.hint}>Informe este código aos clientes para que entrem na fila.</Text>
      <Button
        label="Gerar novo código"
        variant="secondary"
        icon={<RefreshCw size={20} color={colors.ink} />}
        loading={isRegenerating}
        disabled={disabled}
        onPress={onRegenerate}
        style={styles.button}
      />
    </BubbleCardSm>
  );
}

const styles = StyleSheet.create({
  codeBlock: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.cardSm,
    borderWidth: border.thin,
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  caption: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    letterSpacing: typography.letterSpacing.badge,
    color: colors.primary,
  },
  code: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.display,
    lineHeight: typography.lineHeight.display,
    letterSpacing: typography.letterSpacing.wide,
    color: colors.primary,
  },
  hint: {
    marginTop: spacing.sm,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.label,
    lineHeight: typography.lineHeight.label,
    color: colors.muted,
    textAlign: 'center',
  },
  button: {
    marginTop: spacing.md,
  },
});
