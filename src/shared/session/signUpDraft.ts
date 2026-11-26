import type { RegisterInput } from '../api/types';

/**
 * Rascunho do cadastro em memória: a senha nunca é persistida em disco ou enviada por parâmetro de rota.
 * A etapa do estabelecimento (iteração 6) consome e limpa este rascunho.
 */
let draft: RegisterInput | null = null;

export function saveSignUpDraft(input: RegisterInput): void {
  draft = { ...input };
}

export function readSignUpDraft(): RegisterInput | null {
  return draft ? { ...draft } : null;
}

export function clearSignUpDraft(): void {
  draft = null;
}
