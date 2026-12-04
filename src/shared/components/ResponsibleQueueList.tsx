import { useRouter } from 'expo-router';
import { List, Plus } from 'lucide-react-native';
import { SectionList, StyleSheet, View } from 'react-native';
import { colors, spacing } from '@shared/design-system/tokens';
import { useResponsibleQueueList } from '@shared/hooks/useResponsibleQueueList';
import { Button } from './Button';
import { DashboardError } from './DashboardError';
import { DashboardLoading } from './DashboardLoading';
import { EmptyState } from './EmptyState';
import { FormError } from './FormError';
import { QueueListItem } from './QueueListItem';
import { SavedDataNotice } from './SavedDataNotice';
import { ScreenHeader } from './ScreenHeader';
import { SectionLabel } from './SectionLabel';

/** Aba "Filas": filas abertas e encerradas do estabelecimento. */
export function ResponsibleQueueList() {
  const router = useRouter();
  const queues = useResponsibleQueueList();

  const openCreate = () => router.push('/fila/criar');
  const openManage = (id: string) => {
    router.push({ pathname: '/fila/gerenciar/[id]', params: { id } });
  };

  return (
    <View style={styles.flex}>
      <ScreenHeader title="Filas" subtitle="Filas do estabelecimento" />

      {queues.status === 'loading' ? <DashboardLoading /> : null}

      {queues.status === 'error' ? (
        <DashboardError
          message={queues.error ?? 'Não foi possível carregar as filas. Tente novamente.'}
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
            <View style={styles.header}>
              {queues.savedAtLabel ? (
                <SavedDataNotice savedAtLabel={queues.savedAtLabel} />
              ) : null}
              {queues.error ? <FormError message={queues.error} /> : null}
              {queues.sections.length > 0 ? (
                <Button
                  label="Criar nova fila"
                  icon={<Plus size={20} color={colors.white} />}
                  onPress={openCreate}
                />
              ) : null}
            </View>
          }
          ListEmptyComponent={
            <EmptyState
              icon={<List size={32} color={colors.primary} />}
              title="Você ainda não tem filas"
              subtitle="Crie sua primeira fila para começar a atender."
              actionLabel="Criar nova fila"
              onAction={openCreate}
            />
          }
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <SectionLabel label={section.title} />
            </View>
          )}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <QueueListItem
                name={item.name}
                type={item.type}
                status={item.status}
                waitingLabel={item.isOpen ? item.waitingLabel : undefined}
                servedLabel={item.isOpen ? undefined : item.servedLabel}
                onPress={() => openManage(item.id)}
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
  header: {
    gap: spacing.md,
  },
  sectionHeader: {
    marginTop: spacing.lg,
  },
  item: {
    marginBottom: spacing.sm,
  },
});
