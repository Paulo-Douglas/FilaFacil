import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { QueueTracking } from '@shared/components/QueueTracking';
import { ScreenHeader } from '@shared/components/ScreenHeader';
import { colors } from '@shared/design-system/tokens';

export default function AcompanhamentoScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.flex}>
      <ScreenHeader
        title="Acompanhamento"
        subtitle="Atualizado automaticamente"
        onBack={() => router.back()}
      />
      <QueueTracking key={id} queueId={id} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});
