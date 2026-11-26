import { Clock, Users } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { border, colors, radius, spacing, typography } from '@shared/design-system/tokens';
import { Badge } from './Badge';
import { BubbleCard } from './BubbleCard';
import { Button } from './Button';

interface ActiveQueueCardProps {
  establishmentName: string;
  serviceType: string;
  ticket: string;
  positionLabel: string;
  minutesLabel: string;
  peopleAheadLabel: string;
  onTrack: () => void;
}

export function ActiveQueueCard({
  establishmentName,
  serviceType,
  ticket,
  positionLabel,
  minutesLabel,
  peopleAheadLabel,
  onTrack,
}: ActiveQueueCardProps) {
  return (
    <BubbleCard>
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.establishment}>{establishmentName}</Text>
          <Text style={styles.serviceType}>{serviceType}</Text>
        </View>
        <Badge label="EM ANDAMENTO" variant="success" icon={<Clock size={14} color={colors.success} />} />
      </View>

      <View style={styles.ticketBlock}>
        <Text style={styles.ticketCaption}>SUA SENHA</Text>
        <Text accessibilityRole="text" accessibilityLabel={`Sua senha é ${ticket}`} style={styles.ticket}>
          {ticket}
        </Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBlock}>
          <Text style={styles.statValue}>{positionLabel}</Text>
          <Text style={styles.statCaption}>na fila</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statBlock}>
          <Text style={styles.statValue}>{minutesLabel}</Text>
          <Text style={styles.statCaption}>tempo estimado</Text>
        </View>
      </View>

      <View style={styles.peopleRow}>
        <Users size={18} color={colors.muted} />
        <Text style={styles.peopleText}>{peopleAheadLabel}</Text>
      </View>

      <View style={styles.action}>
        <Button label="Ver acompanhamento" onPress={onTrack} />
      </View>
    </BubbleCard>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  titleBlock: {
    flex: 1,
  },
  establishment: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.titleCard,
    lineHeight: typography.lineHeight.titleCard,
    color: colors.ink,
  },
  serviceType: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.muted,
    marginTop: spacing.xxs,
  },
  ticketBlock: {
    alignItems: 'center',
    marginTop: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.cardSm,
    borderWidth: border.thin,
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  ticketCaption: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    letterSpacing: typography.letterSpacing.badge,
    color: colors.primary,
  },
  ticket: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.display,
    lineHeight: typography.lineHeight.display,
    color: colors.primary,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  statBlock: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: border.thin,
    alignSelf: 'stretch',
    backgroundColor: colors.border,
  },
  statValue: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.h1,
    lineHeight: typography.lineHeight.h1,
    color: colors.ink,
  },
  statCaption: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.muted,
    marginTop: spacing.xxs,
  },
  peopleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  peopleText: {
    flex: 1,
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.size.label,
    lineHeight: typography.lineHeight.label,
    color: colors.ink,
  },
  action: {
    marginTop: spacing.lg,
  },
});
