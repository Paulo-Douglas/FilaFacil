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
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const confirmVariant: ButtonVariant = dangerous ? 'danger' : 'primary';

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <Pressable style={styles.overlay} onPress={onCancel} accessibilityRole="button" accessibilityLabel="Fechar">
        <Pressable style={styles.cardWrap} onPress={() => {}}>
          <BubbleCard contentStyle={styles.cardContent}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
            <View style={styles.actions}>
              <View style={styles.actionButton}>
                <Button label={cancelLabel} onPress={onCancel} variant="secondary" />
              </View>
              <View style={styles.actionButton}>
                <Button label={confirmLabel} onPress={onConfirm} variant={confirmVariant} />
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
