import { useRouter } from 'expo-router';
import { CheckCircle, List, LogOut, XCircle } from 'lucide-react-native';
import { useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { colors, spacing } from '@shared/design-system/tokens';
import { useQueueTracking, type QueueTrackingStatus } from '@shared/hooks/useQueueTracking';
import { ActiveQueueCard } from './ActiveQueueCard';
import { Button } from './Button';
import { ConfirmModal } from './ConfirmModal';
import { DashboardError } from './DashboardError';
import { DashboardLoading } from './DashboardLoading';
import { EmptyState } from './EmptyState';
import { FormError } from './FormError';

type EndedStatus = Exclude<QueueTrackingStatus, 'loading' | 'error' | 'tracking'>;

const endedContent: Record<EndedStatus, { icon: ReactNode; title: string; subtitle: string }> = {
  left: {
    icon: <CheckCircle size={32} color={colors.success} />,
    title: 'Saída da fila confirmada',
    subtitle: 'Você pode entrar novamente enquanto a fila estiver aberta.',
  },
  served: {
    icon: <CheckCircle size={32} color={colors.success} />,
    title: 'Atendimento concluído',
    subtitle: 'Sua senha já foi atendida.',
  },
  canceled: {
    icon: <XCircle size={32} color={colors.danger} />,
    title: 'Senha cancelada',
    subtitle: 'A fila foi encerrada ou você saiu dela.',
  },
  missing: {
    icon: <List size={32} color={colors.muted} />,
    title: 'Você não está nesta fila',
    subtitle: 'Volte e escolha uma fila para acompanhar.',
  },
};

interface QueueTrackingProps {
  queueId: string;
}

/** Senha, posição e tempo estimado do cliente, com a opção de sair da fila. */
export function QueueTracking({ queueId }: QueueTrackingProps) {
  const router = useRouter();
  const tracking = useQueueTracking(queueId);
  const [isConfirming, setIsConfirming] = useState(false);

  const handleLeave = async () => {
    await tracking.leave();
    setIsConfirming(false);
  };

  if (tracking.status === 'loading') {
    return <DashboardLoading />;
  }

  if (tracking.status === 'error') {
    return (
      <DashboardError
        message={tracking.error ?? 'Não foi possível carregar sua fila. Tente novamente.'}
        onRetry={tracking.reload}
      />
    );
  }

  if (tracking.status !== 'tracking') {
    const content = endedContent[tracking.status];
    return (
      <ScrollView contentContainerStyle={styles.ended}>
        <EmptyState
          icon={content.icon}
          title={content.title}
          subtitle={content.subtitle}
          actionLabel="Voltar"
          onAction={() => router.back()}
        />
      </ScrollView>
    );
  }

  const { queue } = tracking;
  if (!queue) {
    return null;
  }
  const message = tracking.leaveError ?? tracking.error;

  return (
    <>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {message ? <FormError message={message} /> : null}
        <ActiveQueueCard
          establishmentName={queue.establishmentName}
          serviceType={`${queue.name} · ${queue.serviceType}`}
          isMyTurn={queue.isMyTurn}
          ticket={queue.ticket}
          positionLabel={queue.positionLabel}
          minutesLabel={queue.minutesLabel}
          peopleAheadLabel={queue.peopleAheadLabel}
        />
        <Button
          label="Sair da fila"
          variant="danger"
          icon={<LogOut size={20} color={colors.white} />}
          onPress={() => setIsConfirming(true)}
        />
      </ScrollView>
      <ConfirmModal
        visible={isConfirming}
        title="Sair da fila?"
        description="Você perderá sua senha e seu lugar na fila."
        confirmLabel="Sair da fila"
        dangerous
        loading={tracking.isLeaving}
        onConfirm={() => void handleLeave()}
        onCancel={() => setIsConfirming(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  ended: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
});
