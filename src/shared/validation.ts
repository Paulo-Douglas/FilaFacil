const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validação compartilhada entre cadastro e edição de perfil. */
export function validateName(value: string, message = 'Informe seu nome completo.'): string | undefined {
  return value.trim().length === 0 ? message : undefined;
}

export function validateEmail(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Informe seu e-mail.';
  }
  return EMAIL_PATTERN.test(trimmed) ? undefined : 'Digite um e-mail válido.';
}

/** Código de entrada da fila: 6 caracteres, sem 0, O, 1 e I. */
export const QUEUE_CODE_LENGTH = 6;
export const QUEUE_CODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

/** Remove espaços e passa para maiúsculas, como a API faz. */
export function normalizeQueueCode(value: string): string {
  return value.replace(/\s+/g, '').toUpperCase();
}

export function isValidQueueCode(code: string): boolean {
  return (
    code.length === QUEUE_CODE_LENGTH &&
    [...code].every((character) => QUEUE_CODE_ALPHABET.includes(character))
  );
}
