import { AlertCircle, Bell, Users, XCircle } from 'lucide-react-native';
import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { border, colors, radius, spacing } from '@shared/design-system/tokens';
import { useManageQueue } from '@shared/hooks/useManageQueue';
import { Button } from './Button';
import { ConfirmModal } from './ConfirmModal';
import { DashboardError } from './DashboardError';
import { DashboardLoading } from './DashboardLoading';
import { EmptyState } from './EmptyState';
import { FormError } from './FormError';
import { InfoRow } from './InfoRow';
import { QueueSummaryCard } from './QueueSummaryCard';
import { SectionLabel } from './SectionLabel';
import { TicketListItem } from './TicketListItem';

interface ManageQueueProps {
  queueId: string;
}

/** Senhas da fila, chamada do próximo e encerramento. */
export function ManageQueue({ queueId }: ManageQueueProps) {
  const queue = useManageQueue(queueId);
  const [isConfirming, setIsConfirming] = useState(false);

  const handleClose = async () => {
    await queue.close();
    setIsConfirming(false);
  };

  if (queue.status === 'loading') {
    return <DashboardLoading />;
  }

  if (queue.status === 'error' || !queue.summary) {
    return (
      <DashboardError
        message={queue.error ?? 'Não foi possível carregar a fila. Tente novamente.'}
        onRetry={queue.reload}
      />
    );
  }

  const { summary } = queue;

  return (
    <>
      <FlatList
        data={queue.tickets}
        keyExtractor={(ticket) => ticket.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            {queue.error ? <FormError message={queue.error} /> : null}
            <QueueSummaryCard
              name={summary.name}
              location={summary.location}
              badgeLabel={summary.badgeLabel}
              badgeVariant={summary.badgeVariant}
              waitingValue={summary.waitingValue}
              waitingLabel={summary.waitingLabel}
              averageValue={summary.averageValue}
              averageLabel={summary.averageLabel}
            />
            {!queue.isOpen ? (
              <View style={styles.notice}>
                <InfoRow
                  icon={<AlertCircle size={20} color={colors.warningText} />}
                  text="Fila encerrada. Novas entradas não são permitidas."
                />
              </View>
            ) : null}
            {queue.isOpen || queue.tickets.length > 0 ? (
              <Button
                label="Chamar próximo"
                variant="success"
                icon={<Bell size={20} color={colors.white} />}
                disabled={!queue.canCallNext}
                loading={queue.pendingAction === 'next'}
                onPress={() => void queue.callNext()}
              />
            ) : null}
            {queue.isLastService ? (
              <InfoRow
                icon={<AlertCircle size={18} color={colors.muted} />}
                text="Ninguém aguardando: a chamada só conclui o atendimento atual."
              />
            ) : null}
            <SectionLabel label="Senhas" />
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon={<Users size={32} color={colors.muted} />}
            title="Nenhuma pessoa aguardando"
            subtitle={
              queue.isOpen
                ? 'Quem entrar na fila aparecerá aqui.'
                : 'Todos os atendimentos desta fila foram concluídos.'
            }
          />
        }
        renderItem={({ item }) => (
          <TicketListItem
            code={item.code}
            clientName={item.clientName}
            isServing={item.isServing}
            timeLabel={item.timeLabel}
          />
        )}
        ListFooterComponent={
          queue.isOpen ? (
            <View style={styles.footer}>
              <Button
                label="Encerrar fila"
                variant="danger"
                icon={<XCircle size={20} color={colors.white} />}
                disabled={queue.isBusy}
                onPress={() => setIsConfirming(true)}
              />
            </View>
          ) : undefined
        }
      />
      <ConfirmModal
        visible={isConfirming}
        title="Encerrar fila?"
        description="Quem está aguardando terá a senha cancelada e ninguém mais poderá entrar."
        confirmLabel="Encerrar fila"
        dangerous
        loading={queue.pendingAction === 'close'}
        onConfirm={() => void handleClose()}
        onCancel={() => setIsConfirming(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  list: {
    flexGrow: 1,
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  header: {
    gap: spacing.md,
  },
  notice: {
    padding: spacing.sm,
    borderWidth: border.thin,
    borderColor: colors.warning,
    borderRadius: radius.input,
    backgroundColor: colors.warningSoft,
  },
  footer: {
    marginTop: spacing.lg,
  },
});
