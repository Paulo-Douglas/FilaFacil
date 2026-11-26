/** Variáveis EXPO_PUBLIC_* entram no bundle: apenas valores públicos. */
const publicEnv = process.env;

/** Mantém o app funcional sem backend até a definição do contrato (ver plano, iterção 3). */
export const USE_MOCK = publicEnv.EXPO_PUBLIC_USE_MOCK !== 'false';

export const API_BASE_URL = (publicEnv.EXPO_PUBLIC_API_BASE_URL ?? '').replace(/\/+$/, '');

export const REQUEST_TIMEOUT_MS = 10_000;
