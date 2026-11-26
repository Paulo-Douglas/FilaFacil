import { Clock } from 'lucide-react-native';
import { ScrollView, StyleSheet, View } from 'react-native';
import { EmptyState } from '@shared/components/EmptyState';
import { ScreenHeader } from '@shared/components/ScreenHeader';
import { colors } from '@shared/design-system/tokens';
import { useSession } from '@shared/hooks/useSession';

export default function FilasScreen() {
  const { role } = useSession();
  const isCliente = role === 'cliente';

  return (
    <View style={styles.flex}>
      <ScreenHeader
        title={isCliente ? 'Minhas Filas' : 'Filas'}
        subtitle={isCliente ? 'Acompanhe suas filas' : 'Filas do estabelecimento'}
      />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <EmptyState
          icon={<Clock size={32} color={colors.primary} />}
          title="Em breve"
          subtitle={
            isCliente
              ? 'Suas filas ativas aparecerão neste espaço.'
              : 'As filas do estabelecimento aparecerão neste espaço.'
          }
        />
      </ScrollView>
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
    justifyContent: 'center',
  },
});
