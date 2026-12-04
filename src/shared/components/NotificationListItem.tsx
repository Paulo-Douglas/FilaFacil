import { Clock } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@shared/design-system/tokens';
import { Badge } from './Badge';
import { BubbleCardSm } from './BubbleCardSm';
import { InfoRow } from './InfoRow';

interface NotificationListItemProps {
  title: string;
  body: string;
  timeLabel: string;
  isNew: boolean;
}

export function NotificationListItem({ title, body, timeLabel, isNew }: NotificationListItemProps) {
  return (
    <BubbleCardSm contentStyle={styles.content}>
      <View style={styles.topRow}>
        <Text style={styles.title}>{title}</Text>
        {isNew ? <Badge label="Nova" variant="primary" /> : null}
      </View>
      <Text style={styles.body}>{body}</Text>
      <InfoRow icon={<Clock size={16} color={colors.muted} />} text={timeLabel} />
    </BubbleCardSm>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.xs,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  title: {
    flex: 1,
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.titleCard,
    lineHeight: typography.lineHeight.titleCard,
    color: colors.ink,
  },
  body: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.ink,
  },
});
