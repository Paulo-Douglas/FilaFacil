import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from '@expo-google-fonts/inter';
import { useFonts } from 'expo-font';
import { Stack, usePathname, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@shared/design-system/tokens';
import { useSession } from '@shared/hooks/useSession';
import { QueueNotificationsProvider } from '@shared/notifications/QueueNotificationsProvider';
import { SessionProvider } from '@shared/session/SessionProvider';

function RouteGuard() {
  const { status } = useSession();
  const segments = useSegments();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (status === 'loading') {
      return;
    }

    const currentGroup = segments[0];
    // Rotas avulsas (ex.: Meu estabelecimento) também são válidas para quem está autenticado.
    if (status === 'signed-in' && (currentGroup === '(auth)' || pathname === '/')) {
      router.replace('/(tabs)');
      return;
    }
    if (status === 'signed-out' && currentGroup !== '(auth)') {
      router.replace('/(auth)/onboarding');
    }
  }, [status, segments, pathname, router]);

  return null;
}

function AppContent() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });
  const { status } = useSession();

  if (!fontsLoaded || status === 'loading') {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.primary} />
        <Text style={styles.loadingText}>Carregando…</Text>
      </View>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
      <RouteGuard />
    </>
  );
}

export default function RootLayout() {
  return (
    <SessionProvider>
      <QueueNotificationsProvider>
        <AppContent />
      </QueueNotificationsProvider>
    </SessionProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.bg,
  },
  loadingText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.size.label,
    color: colors.muted,
  },
});
