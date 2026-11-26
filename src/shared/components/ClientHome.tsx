import { useRouter } from 'expo-router';
import { Clock, List, Plus } from 'lucide-react-native';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ActiveQueueCard } from '@shared/components/ActiveQueueCard';
import { Button } from '@shared/components/Button';
import { DashboardError } from '@shared/components/DashboardError';
import { DashboardLoading } from '@shared/components/DashboardLoading';
import { EmptyState } from '@shared/components/EmptyState';
import { QueueListItem } from '@shared/components/QueueListItem';
import { ScreenHeader } from '@shared/components/ScreenHeader';
import { SectionLabel } from '@shared/components/SectionLabel';
import { colors, spacing, touchTarget } from '@shared/design-system/tokens';
import { useClientDashboard } from '@shared/hooks/useClientDashboard';

const PLACEHOLDER_TITLES = {
  track: 'Ver acompanhamento',
  enter: 'Entrar em uma fila',
} as const;

export function ClientHome() {
  const router = useRouter();
  const dashboard = useClientDashboard();
  const showOthers = dashboard.active !== null || dashboard.others.length > 0;

  const openPlaceholder = (title: string) => {
    router.push({ pathname: '/placeholders/em-breve', params: { title } });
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
          {dashboard.active ? (
            <ActiveQueueCard
              establishmentName={dashboard.active.establishmentName}
              serviceType={dashboard.active.serviceType}
              ticket={dashboard.active.ticket}
              positionLabel={dashboard.active.positionLabel}
              minutesLabel={dashboard.active.minutesLabel}
              peopleAheadLabel={dashboard.active.peopleAheadLabel}
              onTrack={() => openPlaceholder(PLACEHOLDER_TITLES.track)}
            />
          ) : (
            <EmptyState
              icon={<Clock size={32} color={colors.primary} />}
              title="Nenhuma fila ativa"
              subtitle="Você ainda não entrou em uma fila. Escolha uma para começar."
              actionLabel={PLACEHOLDER_TITLES.enter}
              onAction={() => openPlaceholder(PLACEHOLDER_TITLES.enter)}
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
          label={PLACEHOLDER_TITLES.enter}
          icon={<Plus size={20} color={colors.white} />}
          onPress={() => openPlaceholder(PLACEHOLDER_TITLES.enter)}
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
