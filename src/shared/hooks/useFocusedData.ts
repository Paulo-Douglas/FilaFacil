import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { ApiError } from '@shared/api/client';

export type LoadStatus = 'loading' | 'ready' | 'error';

export interface FocusedData<T> {
  status: LoadStatus;
  data: T | null;
  /** Com status 'ready', indica que a última atualização falhou e os dados são anteriores. */
  error: string | null;
  reload: () => void;
}

export function messageFor(error: unknown, fallback: string): string {
  return error instanceof ApiError ? error.message : fallback;
}

/**
 * Carrega dados sempre que a tela ganha foco e, se `pollMs` for informado, enquanto ela estiver visível.
 * `load` precisa ser estável (useCallback).
 */
export function useFocusedData<T>(
  load: () => Promise<T>,
  fallbackMessage: string,
  pollMs?: number,
): FocusedData<T> {
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  // Guarda de qual origem vieram os dados: ao voltar à tela, atualiza sem piscar o carregamento.
  const loadedFrom = useRef<(() => Promise<T>) | null>(null);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      let timer: ReturnType<typeof setTimeout> | undefined;

      const run = async () => {
        try {
          const result = await load();
          if (!isActive) {
            return;
          }
          loadedFrom.current = load;
          setData(result);
          setError(null);
          setStatus('ready');
        } catch (reason) {
          if (!isActive) {
            return;
          }
          setError(messageFor(reason, fallbackMessage));
          setStatus(loadedFrom.current === load ? 'ready' : 'error');
        }
        // Agenda só após a resposta, para não acumular requisições em rede lenta.
        if (pollMs) {
          timer = setTimeout(() => void run(), pollMs);
        }
      };

      if (loadedFrom.current !== load) {
        setStatus('loading');
        setError(null);
      }
      void run();

      return () => {
        isActive = false;
        clearTimeout(timer);
      };
      // `attempt` força uma nova carga.
    }, [load, fallbackMessage, pollMs, attempt]),
  );

  const reload = useCallback(() => setAttempt((value) => value + 1), []);

  return { status, data, error, reload };
}
