import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CheckCircle, Clock, Users } from 'lucide-react-native';
import { border, colors, radius, spacing, typography } from '@shared/design-system/tokens';
import { Badge, type BadgeVariant } from './Badge';

export type QueueListItemStatus = 'ativa' | 'finalizada' | 'cancelada' | 'aberta' | 'encerrada';

interface QueueListItemProps {
  name: string;
  type: string;
  status: QueueListItemStatus;
  /** Cliente: senha e horário. Responsável: quantidade atendida. */
  ticket?: string;
  timeLabel?: string;
  servedLabel?: string;
  /** Fila disponível para entrada: quantidade de pessoas aguardando. */
  waitingLabel?: string;
  onPress?: () => void;
}

const statusConfig: Record<QueueListItemStatus, { label: string; variant: BadgeVariant }> = {
  ativa: { label: 'Em andamento', variant: 'success' },
  aberta: { label: 'Aberta', variant: 'success' },
  finalizada: { label: 'Atendido', variant: 'muted' },
  cancelada: { label: 'Cancelado', variant: 'danger' },
  encerrada: { label: 'Encerrada', variant: 'danger' },
};

export function QueueListItem({
  name,
  type,
  ticket,
  status,
  timeLabel,
  servedLabel,
  waitingLabel,
  onPress,
}: QueueListItemProps) {
  const config = statusConfig[status];
  const content = (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.type}>{type}</Text>
        </View>
        <Badge label={config.label} variant={config.variant} />
      </View>
      <View style={styles.bottomRow}>
        {servedLabel ? (
          <View style={styles.timeRow}>
            <CheckCircle size={14} color={colors.muted} />
            <Text style={styles.time}>{servedLabel}</Text>
          </View>
        ) : waitingLabel ? (
          <View style={styles.timeRow}>
            <Users size={14} color={colors.muted} />
            <Text style={styles.time}>{waitingLabel}</Text>
          </View>
        ) : (
          <Text style={styles.ticket}>Senha {ticket ?? '—'}</Text>
        )}
        {timeLabel ? (
          <View style={styles.timeRow}>
            <Clock size={14} color={colors.muted} />
            <Text style={styles.time}>{timeLabel}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${name}, ${config.label}`}
        onPress={onPress}
        style={({ pressed }) => [pressed ? styles.pressed : null]}
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderWidth: border.width,
    borderColor: colors.ink,
    borderRadius: radius.cardSm,
    padding: spacing.md,
  },
  pressed: {
    opacity: 0.9,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  titleBlock: {
    flex: 1,
  },
  name: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.titleCard,
    lineHeight: typography.lineHeight.titleCard,
    color: colors.ink,
  },
  type: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.label,
    lineHeight: typography.lineHeight.label,
    color: colors.muted,
    marginTop: 2,
  },
  bottomRow: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ticket: {
    fontFamily: typography.fontFamily.semibold,
    fontSize: typography.size.label,
    color: colors.ink,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  time: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.size.caption,
    color: colors.muted,
  },
});
