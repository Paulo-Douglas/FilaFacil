import { StyleSheet, View } from 'react-native';
import { ClientHome } from '@shared/components/ClientHome';
import { ResponsibleHome } from '@shared/components/ResponsibleHome';
import { colors } from '@shared/design-system/tokens';
import { useSession } from '@shared/hooks/useSession';

export default function HomeScreen() {
  const { role } = useSession();

  return (
    <View style={styles.container}>
      {role === 'responsavel' ? <ResponsibleHome /> : <ClientHome />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});
