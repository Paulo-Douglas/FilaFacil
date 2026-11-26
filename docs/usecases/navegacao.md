# Navegação - casos de uso

---

## UC-NAV-01 - Navegar pelas abas principais

- **Ator:** Cliente ou Responsável
- **Prioridade:** Alta
- **Pré-condições:** sessão ativa.
- **Gatilho:** entrada nas tabs após login, cadastro ou restauração de sessão.
- **Fluxo principal:**
  1. O sistema exibe a barra inferior com três abas: Início, Filas e Perfil.
  2. O usuário toca em uma aba.
  3. O sistema exibe a tela correspondente e destaca a aba ativa com cor e peso.
- **Fluxos alternativos:**
  - A1 (cliente): a segunda aba se chama "Minhas Filas".
  - A2 (responsável): a segunda aba se chama "Filas".
  - A3 (aba "Filas" nesta fase): exibe a tela "Em breve" com botão voltar.
- **Pós-condições:** o usuário está na aba escolhida, com o estado da tela preservado ao trocar de aba.
- **Regras de negócio:** a barra fica sempre visível nas telas de tabs e não cobre o último item da lista. Navegação só por botões, links e barra inferior, sem controles de prévia.
- **Telas:** `design.md` 8.6.