import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { JoinQueue } from '@shared/components/JoinQueue';
import { ScreenHeader } from '@shared/components/ScreenHeader';
import { colors } from '@shared/design-system/tokens';

export default function EntrarNaFilaScreen() {
  const router = useRouter();

  return (
    <View style={styles.flex}>
      <ScreenHeader
        title="Entrar em uma fila"
        subtitle="Digite o código da fila"
        onBack={() => router.back()}
      />
      <JoinQueue />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});
