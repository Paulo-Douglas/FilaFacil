import { useRouter } from 'expo-router';
import { NotificationHistory } from '@shared/components/NotificationHistory';
import { ScreenHeader } from '@shared/components/ScreenHeader';
import { colors } from '@shared/design-system/tokens';
import { StyleSheet, View } from 'react-native';

export default function NotificacoesScreen() {
  const router = useRouter();

  return (
    <View style={styles.flex}>
      <ScreenHeader
        title="Notificações"
        subtitle="Avisos sobre suas filas"
        onBack={() => router.back()}
      />
      <NotificationHistory />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});
