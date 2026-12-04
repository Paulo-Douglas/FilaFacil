export type NotificationStep =
  | 'canal'
  | 'permissão (consulta)'
  | 'permissão (pedido)'
  | 'scheduleNotificationAsync'
  | 'SQLite (histórico)';

/** Erro original acompanhado da etapa em que ocorreu. */
export class NotificationStepError extends Error {
  constructor(
    public readonly step: NotificationStep,
    public readonly original: unknown,
  ) {
    super(`Falha na etapa: ${step}`);
    this.name = 'NotificationStepError';
  }
}

export async function runStep<T>(step: NotificationStep, action: () => Promise<T>): Promise<T> {
  try {
    return await action();
  } catch (error) {
    throw new NotificationStepError(step, error);
  }
}
