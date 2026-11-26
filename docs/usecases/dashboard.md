# Dashboard - casos de uso

---

## UC-DSH-01 - Visualizar painel do cliente

- **Ator:** Cliente
- **Prioridade:** Alta
- **Iteração:** 8
- **Pré-condições:** sessão ativa com papel cliente.
- **Gatilho:** entrada no app ou toque na aba "Início".
- **Fluxo principal:**
  1. O sistema carrega a fila ativa do cliente.
  2. Exibe cabeçalho com saudação e nome.
  3. Exibe o card de fila ativa com nome do local, tipo de atendimento, badge "EM ANDAMENTO", senha, posição, tempo estimado e pessoas à frente.
  4. Exibe o botão "Ver acompanhamento".
- **Fluxos alternativos:**
  - A1 (sem fila ativa): exibe estado vazio "Nenhuma fila ativa" com botão "Entrar em uma fila".
  - A2 (carregando): exibe indicador de carregamento.
  - A3 (erro): exibe "Não foi possível carregar. Tente novamente." com botão "Tentar de novo".
- **Pós-condições:** cliente vê sua situação atual nas filas.
- **Regras de negócio:** posição e tempo são os dados de maior destaque visual. A senha aparece em tamanho grande.
- **Telas:** `design.md` 8.2.

---

## UC-DSH-02 - Visualizar outras filas do cliente

- **Ator:** Cliente
- **Prioridade:** Média
- **Iteração:** 8
- **Pré-condições:** painel do cliente carregado.
- **Gatilho:** exibição da seção "Outras filas".
- **Fluxo principal:**
  1. O sistema lista as filas em andamento do cliente que não são a principal.
  2. Cada item mostra nome, tipo, senha e status.
- **Fluxos alternativos:**
  - A1 (nenhuma outra fila): exibe "Nenhuma outra fila ativa" e "Você está em apenas uma fila no momento."
- **Pós-condições:** cliente visualiza todas as filas em andamento.
- **Regras de negócio:** a fila principal é a que tem a posição mais próxima. A confirmação dessa regra está pendente no plano.
- **Telas:** `design.md` 8.2.

---

## UC-DSH-03 - Visualizar painel do responsável

- **Ator:** Responsável
- **Prioridade:** Alta
- **Iteração:** 9
- **Pré-condições:** sessão ativa com papel responsável e estabelecimento cadastrado.
- **Gatilho:** entrada no app ou toque na aba "Início".
- **Fluxo principal:**
  1. O sistema carrega o resumo da fila do estabelecimento.
  2. Exibe cabeçalho com saudação e nome do estabelecimento.
  3. Exibe card com nome da fila, badge de status (ABERTA ou ENCERRADA), total de pessoas aguardando e tempo médio.
  4. Exibe os botões "Gerenciar fila" e "Criar nova fila".
- **Fluxos alternativos:**
  - A1 (sem fila): estado vazio "Você ainda não tem filas" com botão "Criar nova fila".
  - A2 (nenhuma pessoa aguardando): exibe 0 e texto "Nenhuma pessoa aguardando".
  - A3 (carregando e erro): mesmos tratamentos do UC-DSH-01.
- **Pós-condições:** responsável vê o estado da fila e acessa as ações.
- **Regras de negócio:** o responsável só enxerga filas do próprio estabelecimento.
- **Telas:** `design.md` 8.3.

---

## UC-DSH-04 - Visualizar filas recentes do responsável

- **Ator:** Responsável
- **Prioridade:** Média
- **Iteração:** 9
- **Pré-condições:** painel do responsável carregado.
- **Gatilho:** exibição da seção "Filas recentes".
- **Fluxo principal:**
  1. O sistema lista as filas recentes do estabelecimento.
  2. Cada item mostra nome, quantidade de atendidos e status (ABERTA ou ENCERRADA).
- **Fluxos alternativos:**
  - A1 (sem histórico): a seção não aparece.
- **Pós-condições:** responsável tem visão rápida do histórico recente.
- **Regras de negócio:** a lista mostra as filas mais recentes, sem paginação nesta fase.
- **Telas:** `design.md` 8.3.