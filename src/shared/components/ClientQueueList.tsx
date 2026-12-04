import { useRouter } from 'expo-router';
import { Clock } from 'lucide-react-native';
import { SectionList, StyleSheet, View } from 'react-native';
import { colors, spacing } from '@shared/design-system/tokens';
import { useClientQueueList } from '@shared/hooks/useClientQueueList';
import { DashboardError } from './DashboardError';
import { DashboardLoading } from './DashboardLoading';
import { EmptyState } from './EmptyState';
import { FormError } from './FormError';
import { QueueListItem } from './QueueListItem';
import { SavedDataNotice } from './SavedDataNotice';
import { ScreenHeader } from './ScreenHeader';
import { SectionLabel } from './SectionLabel';

/** Aba "Minhas Filas": filas em andamento e finalizadas do cliente. */
export function ClientQueueList() {
  const router = useRouter();
  const queues = useClientQueueList();

  const openTracking = (id: string) => {
    router.push({ pathname: '/fila/[id]', params: { id } });
  };

  return (
    <View style={styles.flex}>
      <ScreenHeader title="Minhas Filas" subtitle="Acompanhe suas filas" />

      {queues.status === 'loading' ? <DashboardLoading /> : null}

      {queues.status === 'error' ? (
        <DashboardError
          message={queues.error ?? 'Não foi possível carregar suas filas. Tente novamente.'}
          onRetry={queues.reload}
        />
      ) : null}

      {queues.status === 'ready' ? (
        <SectionList
          sections={queues.sections}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          stickySectionHeadersEnabled={false}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <>
              {queues.savedAtLabel ? (
                <View style={styles.notice}>
                  <SavedDataNotice savedAtLabel={queues.savedAtLabel} />
                </View>
              ) : null}
              {queues.error ? <FormError message={queues.error} /> : null}
              {!queues.hasOngoing ? (
                <EmptyState
                  icon={<Clock size={32} color={colors.primary} />}
                  title="Nenhuma fila ativa"
                  subtitle="Escolha uma fila para acompanhar sua vez por aqui."
                  actionLabel="Entrar em uma fila"
                  onAction={() => router.push('/fila/entrar')}
                />
              ) : null}
            </>
          }
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <SectionLabel label={section.title} />
            </View>
          )}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <QueueListItem
                name={item.establishmentName}
                type={item.serviceType}
                ticket={item.ticket}
                status={item.status}
                timeLabel={item.timeLabel}
                onPress={item.isOngoing ? () => openTracking(item.id) : undefined}
              />
            </View>
          )}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  list: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  notice: {
    marginBottom: spacing.md,
  },
  sectionHeader: {
    marginTop: spacing.sm,
  },
  item: {
    marginBottom: spacing.sm,
  },
});
