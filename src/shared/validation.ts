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
