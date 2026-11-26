import { useRouter } from 'expo-router';
import { EstablishmentEditor } from '@shared/components/EstablishmentEditor';
import { ScreenHeader } from '@shared/components/ScreenHeader';
import { colors } from '@shared/design-system/tokens';
import { StyleSheet, View } from 'react-native';

export default function MeuEstabelecimentoScreen() {
  const router = useRouter();

  return (
    <View style={styles.flex}>
      <ScreenHeader
        title="Meu estabelecimento"
        subtitle="Dados que aparecem para o cliente"
        onBack={() => router.back()}
      />
      <EstablishmentEditor />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});
