import { useRouter } from 'expo-router';
import { Clock, List, Plus } from 'lucide-react-native';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ActiveQueueCard } from '@shared/components/ActiveQueueCard';
import { Button } from '@shared/components/Button';
import { DashboardError } from '@shared/components/DashboardError';
import { DashboardLoading } from '@shared/components/DashboardLoading';
import { EmptyState } from '@shared/components/EmptyState';
import { FormError } from '@shared/components/FormError';
import { QueueListItem } from '@shared/components/QueueListItem';
import { SavedDataNotice } from '@shared/components/SavedDataNotice';
import { ScreenHeader } from '@shared/components/ScreenHeader';
import { SectionLabel } from '@shared/components/SectionLabel';
import { colors, spacing, touchTarget } from '@shared/design-system/tokens';
import { useClientDashboard } from '@shared/hooks/useClientDashboard';

const ENTER_LABEL = 'Entrar em uma fila';

export function ClientHome() {
  const router = useRouter();
  const dashboard = useClientDashboard();
  const { active } = dashboard;
  const showOthers = active !== null || dashboard.others.length > 0;

  const openJoin = () => router.push('/fila/entrar');
  const openTracking = (id: string) => {
    router.push({ pathname: '/fila/[id]', params: { id } });
  };

  return (
    <View style={styles.flex}>
      <ScreenHeader title={`Olá, ${dashboard.greetingName}`} subtitle="Suas filas de hoje" />

      {dashboard.status === 'loading' ? <DashboardLoading /> : null}

      {dashboard.status === 'error' ? (
        <DashboardError
          message={dashboard.error ?? 'Não foi possível carregar suas filas. Tente novamente.'}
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

          {active ? (
            <ActiveQueueCard
              establishmentName={active.establishmentName}
              serviceType={active.serviceType}
              isMyTurn={active.isMyTurn}
              ticket={active.ticket}
              positionLabel={active.positionLabel}
              minutesLabel={active.minutesLabel}
              peopleAheadLabel={active.peopleAheadLabel}
              onTrack={() => openTracking(active.id)}
            />
          ) : (
            <EmptyState
              icon={<Clock size={32} color={colors.primary} />}
              title="Nenhuma fila ativa"
              subtitle="Você ainda não entrou em uma fila. Escolha uma para começar."
              actionLabel={ENTER_LABEL}
              onAction={openJoin}
            />
          )}

          {showOthers ? (
            <View style={styles.others}>
              <SectionLabel label="Outras filas" />
              {dashboard.others.length > 0 ? (
                <View style={styles.othersList}>
                  {dashboard.others.map((queue) => (
                    <QueueListItem
                      key={queue.id}
                      name={queue.establishmentName}
                      type={queue.serviceType}
                      ticket={queue.ticket}
                      status={queue.status}
                      timeLabel={queue.timeLabel}
                      onPress={queue.isOngoing ? () => openTracking(queue.id) : undefined}
                    />
                  ))}
                </View>
              ) : (
                <EmptyState
                  icon={<List size={32} color={colors.muted} />}
                  title="Nenhuma outra fila ativa"
                  subtitle="Você está em apenas uma fila no momento."
                />
              )}
            </View>
          ) : null}
        </ScrollView>
      ) : null}

      <View style={styles.floating}>
        <Button
          label={ENTER_LABEL}
          icon={<Plus size={20} color={colors.white} />}
          onPress={openJoin}
        />
      </View>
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
    paddingBottom: spacing.huge + touchTarget.button + spacing.xl,
  },
  notice: {
    marginBottom: spacing.md,
  },
  refreshError: {
    marginBottom: spacing.md,
  },
  others: {
    marginTop: spacing.xl,
  },
  othersList: {
    gap: spacing.sm,
  },
  floating: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.lg,
  },
});
