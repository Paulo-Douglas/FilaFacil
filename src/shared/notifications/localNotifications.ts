import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const CHANNEL_ID = 'filas';

// Sem handler, o sistema não exibe a notificação com o app aberto.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

async function ensureChannel(): Promise<void> {
  if (Platform.OS !== 'android') {
    return;
  }
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: 'Avisos da fila',
    importance: Notifications.AndroidImportance.HIGH,
  });
}

/** Pede permissão, se ainda não foi decidida, e informa se o app pode notificar. */
export async function requestNotificationPermission(): Promise<boolean> {
  // No Android 13+, o sistema só mostra o pedido se já existir um canal.
  await ensureChannel();
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) {
    return true;
  }
  if (!current.canAskAgain) {
    return false;
  }
  return (await Notifications.requestPermissionsAsync()).granted;
}

/** Exibe uma notificação local imediata; não depende de push remoto. */
export async function showLocalNotification(title: string, body: string): Promise<void> {
  await Notifications.scheduleNotificationAsync({
    content: { title, body, sound: true },
    trigger: Platform.OS === 'android' ? { channelId: CHANNEL_ID } : null,
  });
}
