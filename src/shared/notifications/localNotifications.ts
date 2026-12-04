import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { NotificationStepError, runStep } from './stepError';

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

/** Informa se o canal próprio existe. No Expo Go do Android a criação pode falhar no módulo nativo. */
async function ensureChannel(): Promise<boolean> {
  if (Platform.OS !== 'android') {
    return false;
  }
  try {
    await createChannel();
    return true;
  } catch {
    // Sem canal próprio, o sistema usa o canal padrão do expo-notifications; a permissão e o envio seguem.
    return false;
  }
}

async function createChannel(): Promise<void> {
  await runStep('canal', () =>
    Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Avisos da fila',
      importance: Notifications.AndroidImportance.HIGH,
    }),
  );
}

/** Pede permissão, se ainda não foi decidida, e informa se o app pode notificar. */
export async function requestNotificationPermission(): Promise<boolean> {
  // No Android 13+, o sistema só mostra o pedido se já existir um canal.
  await ensureChannel();
  const current = await runStep('permissão (consulta)', () =>
    Notifications.getPermissionsAsync(),
  );
  if (current.granted) {
    return true;
  }
  if (!current.canAskAgain) {
    return false;
  }
  const requested = await runStep('permissão (pedido)', () =>
    Notifications.requestPermissionsAsync(),
  );
  return requested.granted;
}

/** Exibe uma notificação local imediata; não depende de push remoto. */
export async function showLocalNotification(title: string, body: string): Promise<void> {
  const hasChannel = await ensureChannel();
  await runStep('scheduleNotificationAsync', () =>
    Notifications.scheduleNotificationAsync({
      content: { title, body, sound: true },
      trigger: hasChannel ? { channelId: CHANNEL_ID } : null,
    }),
  );
}

/** Diagnóstico: registra a etapa, o erro original e o status atual da permissão. */
export async function logNotificationError(error: unknown): Promise<void> {
  const isStep = error instanceof NotificationStepError;
  const original = isStep ? error.original : error;
  let permission: unknown;
  try {
    permission = await Notifications.getPermissionsAsync();
  } catch (reason) {
    permission = `falha ao consultar: ${String(reason)}`;
  }
  const isError = original instanceof Error;
  // O terminal do Expo reformata textos com stack e descarta a mensagem: o stack vai à parte, em JSON.
  console.error(
    JSON.stringify({
      origem: 'notificações',
      etapa: isStep ? error.step : 'desconhecida',
      nome: isError ? original.name : typeof original,
      codigo: isError && 'code' in original ? String(original.code) : null,
      mensagem: isError ? original.message : String(original),
      permissao: permission,
    }),
  );
  console.log('[notificações] stack:', JSON.stringify(isError ? (original.stack ?? null) : null));
}
