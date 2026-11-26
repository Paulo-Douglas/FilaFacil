# Casos de uso — FilaFácil (escopo atual)

Documentação dos casos de uso do app, organizada por módulo. Cada módulo fica em uma pasta com um arquivo `casos-de-uso.md`, que contém todos os casos daquele módulo.

## Módulos

| Pasta | Módulo | Casos |
|---|---|---|
| `autenticacao/` | Entrada, cadastro e saída | UC-AUT-01 a UC-AUT-08 |
| `dashboard/` | Painel inicial de cliente e responsável | UC-DSH-01 a UC-DSH-04 |
| `perfil/` | Perfil e dados do estabelecimento | UC-PER-01 a UC-PER-03 |
| `navegacao/` | Navegação principal por papel | UC-NAV-01 |

## Atores

- **Visitante**: usuário sem sessão.
- **Cliente**: usuário com conta de cliente. Entra em filas e acompanha sua senha.
- **Responsável**: usuário com conta de responsável. Possui um estabelecimento e gerencia suas filas.
- **Sistema**: processos automáticos, como restaurar a sessão ao abrir o app.

## Convenções

- IDs: `UC-<MÓDULO>-<NÚMERO>`, com o número sequencial dentro do módulo.
- Prioridade: **Alta** (necessária para o MVP), **Média** (importante, mas não bloqueia o fluxo).
- Iteração: indica em qual iteração de `docs/plano-de-acao.md` o caso é entregue.
- Telas: referenciam as seções de `design.md`.
- Caso fora do escopo atual aparece com status **Previsto** e não deve ser implementado nesta fase.

## Modelo de cada caso

Cada caso segue a mesma estrutura: ator, prioridade, iteração, pré-condições, gatilho, fluxo principal, fluxos alternativos, pós-condições, regras de negócio e telas.

## Fora do escopo desta fase

Entrar em uma fila (QR ou código), acompanhar a fila, gerenciar a fila e criar fila. Esses casos serão documentados na próxima fase.