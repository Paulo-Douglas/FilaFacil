import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { ApiError } from '@shared/api/client';
import { readFromCache, saveToCache } from '@shared/storage/queueCache';

export type LoadStatus = 'loading' | 'ready' | 'error';

export interface FocusedData<T> {
  status: LoadStatus;
  data: T | null;
  /** Com status 'ready', indica que a última atualização falhou e os dados são anteriores. */
  error: string | null;
  /** Hora dos dados exibidos quando a API não respondeu; null se estão atualizados. */
  savedAtLabel: string | null;
  reload: () => void;
}

interface FocusedDataOptions {
  pollMs?: number;
  /** Guarda os dados no aparelho para uso sem conexão. Deve incluir o id do usuário. */
  cacheKey?: string;
}

// Sem status HTTP, a API não chegou a responder.
function isUnreachable(error: unknown): boolean {
  return error instanceof ApiError && error.status === undefined;
}

function formatSavedAt(savedAt: string): string {
  const date = new Date(savedAt);
  const pad = (value: number) => String(value).padStart(2, '0');
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  return date.toDateString() === new Date().toDateString()
    ? time
    : `${pad(date.getDate())}/${pad(date.getMonth() + 1)}, ${time}`;
}

export function messageFor(error: unknown, fallback: string): string {
  return error instanceof ApiError ? error.message : fallback;
}

/**
 * Carrega dados sempre que a tela ganha foco e, se `pollMs` for informado, enquanto ela estiver visível.
 * Com `cacheKey`, se a API não responder, mostra os últimos dados salvos no aparelho.
 * `load` precisa ser estável (useCallback).
 */
export function useFocusedData<T>(
  load: () => Promise<T>,
  fallbackMessage: string,
  { pollMs, cacheKey }: FocusedDataOptions = {},
): FocusedData<T> {
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  // Guarda de qual origem vieram os dados: ao voltar à tela, atualiza sem piscar o carregamento.
  const loadedFrom = useRef<(() => Promise<T>) | null>(null);
  const loadedAt = useRef<string | null>(null);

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
          const now = new Date().toISOString();
          loadedFrom.current = load;
          loadedAt.current = now;
          setData(result);
          setSavedAt(null);
          setError(null);
          setStatus('ready');
          if (cacheKey) {
            void saveToCache(cacheKey, { data: result, savedAt: now });
          }
        } catch (reason) {
          if (!isActive) {
            return;
          }
          const canUseSaved = cacheKey !== undefined && isUnreachable(reason);
          const cached = canUseSaved ? await readFromCache<T>(cacheKey) : null;
          if (!isActive) {
            return;
          }
          const memoryAt = loadedFrom.current === load ? loadedAt.current : null;
          // Outra tela com a mesma chave pode ter salvo dados mais novos que os desta.
          if (cached && (!memoryAt || cached.savedAt > memoryAt)) {
            loadedFrom.current = load;
            loadedAt.current = cached.savedAt;
            setData(cached.data);
          }
          const shownAt = loadedFrom.current === load ? loadedAt.current : null;
          if (canUseSaved && shownAt) {
            setSavedAt(shownAt);
            setError(null);
            setStatus('ready');
          } else {
            setError(messageFor(reason, fallbackMessage));
            setStatus(shownAt ? 'ready' : 'error');
          }
        }
        // Agenda só após a resposta, para não acumular requisições em rede lenta.
        if (pollMs) {
          timer = setTimeout(() => void run(), pollMs);
        }
      };

      if (loadedFrom.current !== load) {
        setStatus('loading');
        setError(null);
        setSavedAt(null);
      }
      void run();

      return () => {
        isActive = false;
        clearTimeout(timer);
      };
      // `attempt` força uma nova carga.
    }, [load, fallbackMessage, pollMs, cacheKey, attempt]),
  );

  const reload = useCallback(() => setAttempt((value) => value + 1), []);

  return {
    status,
    data,
    error,
    savedAtLabel: savedAt ? formatSavedAt(savedAt) : null,
    reload,
  };
}
