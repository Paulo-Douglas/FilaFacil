import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { border, colors, radius, spacing, touchTarget, typography } from '@shared/design-system/tokens';
import { Button, type ButtonVariant } from './Button';
import { BubbleCard } from './BubbleCard';

interface ConfirmModalProps {
  visible: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  dangerous?: boolean;
  /** Ação em andamento: bloqueia os botões e o fechamento. */
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  visible,
  title,
  description,
  confirmLabel,
  cancelLabel = 'Cancelar',
  dangerous = false,
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const confirmVariant: ButtonVariant = dangerous ? 'danger' : 'primary';

  const handleCancel = () => {
    if (!loading) {
      onCancel();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleCancel}>
      <Pressable style={styles.overlay} onPress={handleCancel} accessibilityRole="button" accessibilityLabel="Fechar">
        <Pressable style={styles.cardWrap} onPress={() => {}}>
          <BubbleCard contentStyle={styles.cardContent}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
            <View style={styles.actions}>
              <View style={styles.actionButton}>
                <Button label={cancelLabel} onPress={handleCancel} variant="secondary" disabled={loading} />
              </View>
              <View style={styles.actionButton}>
                <Button label={confirmLabel} onPress={onConfirm} variant={confirmVariant} loading={loading} />
              </View>
            </View>
          </BubbleCard>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  cardWrap: {
    width: '100%',
    maxWidth: 360,
  },
  cardContent: {
    padding: spacing.xl,
  },
  title: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.h2,
    lineHeight: typography.lineHeight.h2,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  description: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.muted,
    marginBottom: spacing.xl,
  },
  actions: {
    gap: spacing.sm,
  },
  actionButton: {
    minHeight: touchTarget.button,
  },
});
