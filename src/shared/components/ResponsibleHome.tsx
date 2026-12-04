import { useRouter } from 'expo-router';
import { List, Users } from 'lucide-react-native';
import { ScrollView, StyleSheet, View } from 'react-native';
import { DashboardError } from '@shared/components/DashboardError';
import { DashboardLoading } from '@shared/components/DashboardLoading';
import { EmptyState } from '@shared/components/EmptyState';
import { FormError } from '@shared/components/FormError';
import { QueueListItem } from '@shared/components/QueueListItem';
import { QueueSummaryCard } from '@shared/components/QueueSummaryCard';
import { SavedDataNotice } from '@shared/components/SavedDataNotice';
import { ScreenHeader } from '@shared/components/ScreenHeader';
import { SectionLabel } from '@shared/components/SectionLabel';
import { colors, spacing } from '@shared/design-system/tokens';
import { useResponsibleDashboard } from '@shared/hooks/useResponsibleDashboard';

/** Dashboard do responsável: resumo da fila principal e filas recentes. */
export function ResponsibleHome() {
  const router = useRouter();
  const dashboard = useResponsibleDashboard();

  const { summary } = dashboard;
  const openCreate = () => router.push('/fila/criar');
  const openManage = (id: string) => {
    router.push({ pathname: '/fila/gerenciar/[id]', params: { id } });
  };

  return (
    <View style={styles.flex}>
      <ScreenHeader title={`Olá, ${dashboard.greetingName}`} subtitle={dashboard.subtitle} />

      {dashboard.status === 'loading' ? <DashboardLoading /> : null}

      {dashboard.status === 'error' ? (
        <DashboardError
          message={dashboard.error ?? 'Não foi possível carregar o painel. Tente novamente.'}
          onRetry={dashboard.reload}
        />
      ) : null}

      {dashboard.status === 'ready' ? (
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {dashboard.savedAtLabel ? (
            <View style={styles.notice}>
              <SavedDataNotice savedAtLabel={dashboard.savedAtLabel} />
            </View>
          ) : null}
          {dashboard.error ? (
            <View style={styles.refreshError}>
              <FormError message={dashboard.error} />
            </View>
          ) : null}

          {summary ? (
            <>
              <QueueSummaryCard
                name={summary.name}
                location={summary.location}
                badgeLabel={summary.badgeLabel}
                badgeVariant={summary.badgeVariant}
                waitingValue={summary.waitingValue}
                waitingLabel={summary.waitingLabel}
                averageValue={summary.averageValue}
                averageLabel={summary.averageLabel}
                onManage={() => openManage(summary.id)}
                onCreate={openCreate}
              />

              {!summary.hasWaiting ? (
                <View style={styles.noWaiting}>
                  <EmptyState
                    icon={<Users size={32} color={colors.muted} />}
                    title="Nenhuma pessoa aguardando"
                    subtitle="A fila está vazia no momento."
                  />
                </View>
              ) : null}

              <View style={styles.recent}>
                <SectionLabel label="Filas recentes" />
                {dashboard.recentQueues.length > 0 ? (
                  <View style={styles.list}>
                    {dashboard.recentQueues.map((queue) => (
                      <QueueListItem
                        key={queue.id}
                        name={queue.name}
                        type={queue.type}
                        status={queue.status}
                        servedLabel={queue.servedLabel}
                        onPress={() => openManage(queue.id)}
                      />
                    ))}
                  </View>
                ) : (
                  <EmptyState
                    icon={<List size={32} color={colors.muted} />}
                    title="Nenhuma fila recente"
                    subtitle="As filas do estabelecimento aparecerão aqui."
                  />
                )}
              </View>
            </>
          ) : (
            <EmptyState
              icon={<List size={32} color={colors.primary} />}
              title="Você ainda não tem filas"
              subtitle="Crie sua primeira fila para começar a atender."
              actionLabel="Criar nova fila"
              onAction={openCreate}
            />
          )}
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  notice: {
    marginBottom: spacing.md,
  },
  refreshError: {
    marginBottom: spacing.md,
  },
  noWaiting: {
    marginTop: spacing.md,
  },
  recent: {
    marginTop: spacing.xl,
  },
  list: {
    gap: spacing.sm,
  },
});
