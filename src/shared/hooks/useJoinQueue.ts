import { useState } from 'react';
import { join } from '@shared/api/queue.service';
import {
  isValidQueueCode,
  normalizeQueueCode,
  QUEUE_CODE_ALPHABET,
  QUEUE_CODE_LENGTH,
} from '@shared/validation';
import { messageFor } from './useFocusedData';

export interface JoinedQueueView {
  id: string;
  name: string;
  establishmentName: string;
  ticket: string | null;
}

export interface JoinQueueState {
  code: string;
  setCode: (value: string) => void;
  /** Problema no que foi digitado; vazio enquanto o código está incompleto. */
  codeError: string | undefined;
  canSubmit: boolean;
  submit: () => Promise<void>;
  isJoining: boolean;
  joinError: string | null;
  joined: JoinedQueueView | null;
}

function validateCode(code: string): string | undefined {
  if ([...code].some((character) => !QUEUE_CODE_ALPHABET.includes(character))) {
    return 'O código usa só letras e números, sem 0, O, 1 e I. Confira o que foi informado.';
  }
  return undefined;
}

/** Conduz a entrada em uma fila pelo código informado pelo estabelecimento. */
export function useJoinQueue(): JoinQueueState {
  const [code, setRawCode] = useState('');
  const [isJoining, setIsJoining] = useState(false);
  const [joinError, setJoinError] = useState<string | null>(null);
  const [joined, setJoined] = useState<JoinedQueueView | null>(null);

  const setCode = (value: string) => {
    // Ignora espaços e maiúsculas, como a API, e não deixa passar do tamanho do código.
    setRawCode(normalizeQueueCode(value).slice(0, QUEUE_CODE_LENGTH));
    setJoinError(null);
  };

  const canSubmit = isValidQueueCode(code) && !isJoining;

  const submit = async () => {
    if (!canSubmit) {
      return;
    }
    setIsJoining(true);
    setJoinError(null);
    try {
      const queue = await join(code);
      setJoined({
        id: queue.id,
        name: queue.name,
        establishmentName: queue.establishmentName,
        ticket: queue.ticket,
      });
    } catch (reason) {
      setJoinError(messageFor(reason, 'Não foi possível entrar na fila. Tente novamente.'));
    } finally {
      setIsJoining(false);
    }
  };

  return {
    code,
    setCode,
    codeError: validateCode(code),
    canSubmit,
    submit,
    isJoining,
    joinError,
    joined,
  };
}
