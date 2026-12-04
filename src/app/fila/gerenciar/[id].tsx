import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { ManageQueue } from '@shared/components/ManageQueue';
import { ScreenHeader } from '@shared/components/ScreenHeader';
import { colors } from '@shared/design-system/tokens';

export default function GerenciarFilaScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.flex}>
      <ScreenHeader
        title="Gerenciar fila"
        subtitle="Atualizado automaticamente"
        onBack={() => router.back()}
      />
      <ManageQueue key={id} queueId={id} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});
