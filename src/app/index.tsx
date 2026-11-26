import { Redirect } from 'expo-router';
import { useSession } from '@shared/hooks/useSession';

export default function Index() {
  const { status } = useSession();

  if (status === 'loading') {
    return null;
  }

  return <Redirect href={status === 'signed-in' ? '/(tabs)' : '/(auth)/onboarding'} />;
}
