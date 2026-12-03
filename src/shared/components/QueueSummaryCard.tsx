import { Circle, MapPin, Plus, Settings2, Timer, Users, X } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@shared/design-system/tokens';
import { Badge, type BadgeVariant } from './Badge';
import { BubbleCard } from './BubbleCard';
import { Button } from './Button';
import { StatTile } from './StatTile';

interface QueueSummaryCardProps {
  name: string;
  location: string;
  badgeLabel: string;
  badgeVariant: BadgeVariant;
  waitingValue: string;
  waitingLabel: string;
  averageValue: string;
  averageLabel: string;
  /** Sem ações, o card é apenas informativo. */
  onManage?: () => void;
  onCreate?: () => void;
}

export function QueueSummaryCard({
  name,
  location,
  badgeLabel,
  badgeVariant,
  waitingValue,
  waitingLabel,
  averageValue,
  averageLabel,
  onManage,
  onCreate,
}: QueueSummaryCardProps) {
  const statusIcon =
    badgeVariant === 'success' ? (
      <Circle size={12} color={colors.success} />
    ) : (
      <X size={12} color={colors.danger} />
    );

  return (
    <BubbleCard>
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.name}>{name}</Text>
          <View style={styles.locationRow}>
            <MapPin size={14} color={colors.muted} />
            <Text style={styles.location}>{location}</Text>
          </View>
        </View>
        <Badge label={badgeLabel} variant={badgeVariant} icon={statusIcon} />
      </View>

      <View style={styles.statsRow}>
        <StatTile icon={<Users size={20} color={colors.primary} />} value={waitingValue} label={waitingLabel} />
        <StatTile icon={<Timer size={20} color={colors.primary} />} value={averageValue} label={averageLabel} />
      </View>

      {onManage || onCreate ? (
        <View style={styles.actions}>
          {onManage ? (
            <Button
              label="Gerenciar fila"
              variant="success"
              icon={<Settings2 size={20} color={colors.white} />}
              onPress={onManage}
            />
          ) : null}
          {onCreate ? (
            <Button
              label="Criar nova fila"
              variant="secondary"
              icon={<Plus size={20} color={colors.ink} />}
              onPress={onCreate}
            />
          ) : null}
        </View>
      ) : null}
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
  name: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.titleCard,
    lineHeight: typography.lineHeight.titleCard,
    color: colors.ink,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    marginTop: spacing.xxs,
  },
  location: {
    flex: 1,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.label,
    lineHeight: typography.lineHeight.label,
    color: colors.muted,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
});
