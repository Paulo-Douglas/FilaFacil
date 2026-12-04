import { useRouter } from 'expo-router';
import { CheckCircle, List } from 'lucide-react-native';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@shared/design-system/tokens';
import { useJoinQueue } from '@shared/hooks/useJoinQueue';
import { BubbleCard } from './BubbleCard';
import { Button } from './Button';
import { ConfirmModal } from './ConfirmModal';
import { DashboardError } from './DashboardError';
import { DashboardLoading } from './DashboardLoading';
import { EmptyState } from './EmptyState';
import { FormError } from './FormError';
import { QueueListItem } from './QueueListItem';

/** Lista as filas abertas, confirma a entrada e mostra a senha recebida. */
export function JoinQueue() {
  const router = useRouter();
  const { joined, selected, ...state } = useJoinQueue();

  if (joined) {
    return (
      <ScrollView contentContainerStyle={styles.success} showsVerticalScrollIndicator={false}>
        <BubbleCard>
          <View accessibilityRole="alert" style={styles.successContent}>
            <CheckCircle size={36} color={colors.success} />
            <Text style={styles.successTitle}>
              {joined.ticket ? `Pronto! Sua senha é ${joined.ticket}` : 'Pronto! Você entrou na fila'}
            </Text>
            <Text style={styles.successText}>{`${joined.establishmentName} · ${joined.name}`}</Text>
          </View>
          <View style={styles.actions}>
            <Button
              label="Ver acompanhamento"
              onPress={() =>
                router.replace({ pathname: '/fila/[id]', params: { id: joined.id } })
              }
            />
            <Button label="Voltar" variant="secondary" onPress={() => router.back()} />
          </View>
        </BubbleCard>
      </ScrollView>
    );
  }

  if (state.status === 'loading') {
    return <DashboardLoading />;
  }

  if (state.status === 'error') {
    return (
      <DashboardError
        message={state.error ?? 'Não foi possível carregar as filas. Tente novamente.'}
        onRetry={state.reload}
      />
    );
  }

  const message = state.joinError ?? state.error;

  return (
    <>
      <FlatList
        data={state.queues}
        keyExtractor={(queue) => queue.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={message ? <FormError message={message} /> : undefined}
        ListEmptyComponent={
          <EmptyState
            icon={<List size={32} color={colors.muted} />}
            title="Nenhuma fila aberta"
            subtitle="Não há filas abertas no momento. Tente novamente mais tarde."
            actionLabel="Atualizar"
            onAction={state.reload}
          />
        }
        renderItem={({ item }) => (
          <QueueListItem
            name={item.establishmentName}
            type={`${item.name} · ${item.serviceType}`}
            status={item.ticket ? 'ativa' : 'aberta'}
            ticket={item.ticket ?? undefined}
            waitingLabel={item.ticket ? undefined : item.waitingLabel}
            timeLabel={item.timeLabel}
            onPress={() =>
              item.ticket
                ? router.push({ pathname: '/fila/[id]', params: { id: item.id } })
                : state.select(item)
            }
          />
        )}
      />
      <ConfirmModal
        visible={selected !== null}
        title="Entrar nesta fila?"
        description={
          selected
            ? `${selected.establishmentName} · ${selected.name}. ${selected.waitingLabel}. Tempo estimado: ${selected.timeLabel}.`
            : ''
        }
        confirmLabel="Entrar na fila"
        loading={state.isJoining}
        onConfirm={() => void state.confirm()}
        onCancel={state.cancel}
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
  success: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  successContent: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  successTitle: {
    fontFamily: typography.fontFamily.extrabold,
    fontSize: typography.size.h2,
    lineHeight: typography.lineHeight.h2,
    color: colors.ink,
    textAlign: 'center',
  },
  successText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.muted,
    textAlign: 'center',
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.xl,
  },
});
