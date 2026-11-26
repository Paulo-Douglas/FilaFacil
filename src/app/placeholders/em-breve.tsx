import { useLocalSearchParams, useRouter } from 'expo-router';
import { Clock } from 'lucide-react-native';
import { ScrollView, StyleSheet, View } from 'react-native';
import { EmptyState } from '@shared/components/EmptyState';
import { ScreenHeader } from '@shared/components/ScreenHeader';
import { colors } from '@shared/design-system/tokens';

/** Destino reutilizável dos botões fora de escopo: título + botão voltar. */
export default function EmBreveScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ title?: string }>();
  const rawTitle = Array.isArray(params.title) ? params.title[0] : params.title;
  const title = rawTitle?.trim() ? rawTitle.trim() : 'Em breve';

  return (
    <View style={styles.flex}>
      <ScreenHeader title={title} subtitle="Funcionalidade em preparação" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <EmptyState
          icon={<Clock size={32} color={colors.primary} />}
          title={title}
          subtitle="Esta funcionalidade estará disponível em breve."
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
