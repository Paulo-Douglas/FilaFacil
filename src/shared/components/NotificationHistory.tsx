import { Bell } from 'lucide-react-native';
import { FlatList, StyleSheet, View } from 'react-native';
import { colors, spacing } from '@shared/design-system/tokens';
import { useNotificationHistory } from '@shared/hooks/useNotificationHistory';
import { Button } from './Button';
import { DashboardError } from './DashboardError';
import { DashboardLoading } from './DashboardLoading';
import { EmptyState } from './EmptyState';
import { FormError } from './FormError';
import { NotificationListItem } from './NotificationListItem';

/** Histórico de notificações salvo no aparelho, com envio de teste. */
export function NotificationHistory() {
  const history = useNotificationHistory();

  if (history.status === 'loading') {
    return <DashboardLoading />;
  }

  if (history.status === 'error') {
    return (
      <DashboardError
        message={history.error ?? 'Não foi possível carregar suas notificações. Tente novamente.'}
        onRetry={history.reload}
      />
    );
  }

  const message = history.testError ?? history.error;

  return (
    <FlatList
      data={history.notifications}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View style={styles.header}>
          {message ? <FormError message={message} /> : null}
          <Button
            label="Testar notificação"
            variant="secondary"
            icon={<Bell size={20} color={colors.ink} />}
            loading={history.isTesting}
            onPress={() => void history.sendTest()}
          />
        </View>
      }
      ListEmptyComponent={
        <EmptyState
          icon={<Bell size={32} color={colors.primary} />}
          title="Nenhuma notificação"
          subtitle="Os avisos sobre a sua vez na fila aparecem aqui."
        />
      }
      renderItem={({ item }) => (
        <View style={styles.item}>
          <NotificationListItem
            title={item.title}
            body={item.body}
            timeLabel={item.timeLabel}
            isNew={item.isNew}
          />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  header: {
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  item: {
    marginBottom: spacing.md,
  },
});
