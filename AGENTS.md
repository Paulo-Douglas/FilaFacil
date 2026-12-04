# FilaFácil (front)

App de filas virtuais em Expo + Expo Router, com backend Spring Boot (repositório FileFacil-Backend).

## Plano
Seguir `PLANO-2-FINALIZACAO.md`, um passo por vez. O contrato da API está em `PLANO-1-ALINHAMENTO.md`.

## Estrutura
- `src/app`: rotas. Só compõem telas.
- `src/shared/components`: componentes reutilizáveis.
- `src/shared/hooks`: estado e regras de tela.
- `src/shared/api`: services, tipos e mock.
- `src/shared/session`: sessão (SecureStore).
- `src/shared/design-system`: tokens e tema.

## Regras
- Reutilizar componentes antes de criar. Cores e tamanhos vêm dos tokens.
- Seguir `DESING.md` e as skills em `.agents/skills`.
- Textos em pt-BR. Tratar carregando, vazio e erro.
- Sem `fetch` em componente: usar os services.
- Instalar pacotes com `npx expo install`. O app precisa rodar no Expo Go.
- Antes de encerrar: `npx tsc --noEmit`.
- Commit por passo, sem push. Nunca commitar `.env.local`.