import { Bell, Clock } from 'lucide-react-native';
import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { border, colors, radius, spacing, typography } from '@shared/design-system/tokens';
import { Badge } from './Badge';
import { InfoRow } from './InfoRow';

interface TicketListItemProps {
  code: string;
  clientName: string;
  isServing: boolean;
  timeLabel?: string;
}

/** Senha de um cliente na fila do responsável. */
export const TicketListItem = memo(function TicketListItem({
  code,
  clientName,
  isServing,
  timeLabel,
}: TicketListItemProps) {
  return (
    <View style={[styles.container, isServing ? styles.serving : null]}>
      <Text style={styles.code}>{code}</Text>
      <View style={styles.details}>
        <Text style={styles.name}>{clientName}</Text>
        {timeLabel ? (
          <InfoRow icon={<Clock size={16} color={colors.muted} />} text={timeLabel} />
        ) : null}
        {isServing ? (
          <Badge
            label="Em atendimento"
            variant="warning"
            icon={<Bell size={14} color={colors.warningText} />}
          />
        ) : null}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.card,
    borderWidth: border.width,
    borderColor: colors.ink,
    borderRadius: radius.cardSm,
  },
  serving: {
    backgroundColor: colors.warningSoft,
  },
  code: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.h2,
    lineHeight: typography.lineHeight.h2,
    color: colors.ink,
  },
  details: {
    flex: 1,
    gap: spacing.xxs,
  },
  name: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.ink,
  },
});
