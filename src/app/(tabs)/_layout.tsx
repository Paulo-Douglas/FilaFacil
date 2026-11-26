import { Tabs } from 'expo-router';
import { BottomNav } from '@shared/components/BottomNav';
import { useSession } from '@shared/hooks/useSession';

export default function TabsLayout() {
  const { role } = useSession();
  const queuesLabel = role === 'cliente' ? 'Minhas Filas' : 'Filas';

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => (
        <BottomNav
          state={props.state}
          navigateToTab={props.navigateToTab}
          role={role}
          insets={props.insets}
        />
      )}
    >
      <Tabs.Screen name="index" options={{ title: 'Início' }} />
      <Tabs.Screen name="filas" options={{ title: queuesLabel }} />
      <Tabs.Screen name="perfil" options={{ title: 'Perfil' }} />
    </Tabs>
  );
}
