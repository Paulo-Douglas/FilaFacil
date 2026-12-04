import { ClientQueueList } from '@shared/components/ClientQueueList';
import { ResponsibleQueueList } from '@shared/components/ResponsibleQueueList';
import { useSession } from '@shared/hooks/useSession';

export default function FilasScreen() {
  const { role } = useSession();

  return role === 'responsavel' ? <ResponsibleQueueList /> : <ClientQueueList />;
}
