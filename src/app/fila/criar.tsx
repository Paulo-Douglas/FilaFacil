import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { CreateQueueForm } from '@shared/components/CreateQueueForm';
import { ScreenHeader } from '@shared/components/ScreenHeader';
import { colors } from '@shared/design-system/tokens';

export default function CriarFilaScreen() {
  const router = useRouter();

  return (
    <View style={styles.flex}>
      <ScreenHeader
        title="Criar nova fila"
        subtitle="Informe os dados da fila"
        onBack={() => router.back()}
      />
      <CreateQueueForm />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});
