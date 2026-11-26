# Perfil - casos de uso

---

## UC-PER-01 - Visualizar perfil

- **Ator:** Cliente ou Responsável
- **Prioridade:** Alta
- **Iteração:** 10
- **Pré-condições:** sessão ativa.
- **Gatilho:** toque na aba "Perfil".
- **Fluxo principal:**
  1. O sistema exibe avatar com a inicial, nome, e-mail e badge do tipo de conta.
  2. Exibe a lista de opções conforme o papel.
- **Fluxos alternativos:**
  - A1 (responsável): inclui "Meu estabelecimento" como primeira opção.
  - A2 (cliente): a opção "Meu estabelecimento" não aparece.
- **Pós-condições:** usuário vê seus dados e as opções disponíveis.
- **Regras de negócio:** as opções mudam conforme o papel. Nenhum botão técnico de prévia aparece.
- **Telas:** `design.md` 8.4.

---

## UC-PER-02 - Editar perfil

- **Ator:** Cliente ou Responsável
- **Prioridade:** Média
- **Iteração:** 10
- **Pré-condições:** sessão ativa.
- **Gatilho:** toque em "Editar perfil".
- **Fluxo principal:**
  1. O usuário altera nome e/ou e-mail.
  2. Toca em "Salvar".
  3. O sistema valida e salva as alterações.
  4. O sistema atualiza o perfil exibido.
- **Fluxos alternativos:**
  - A1 (campo inválido): mensagem abaixo do campo, mesma validação do cadastro.
  - A2 (e-mail já em uso): "Este e-mail já está em uso por outra conta."
  - A3 (falha no servidor): erro com ícone e texto, dados preservados.
- **Pós-condições:** perfil atualizado.
- **Regras de negócio:** o e-mail continua obrigatório. A troca de senha não faz parte deste caso nesta fase.
- **Telas:** `design.md` 8.4.

---

## UC-PER-03 - Visualizar e editar o estabelecimento

- **Ator:** Responsável
- **Prioridade:** Alta
- **Iteração:** 10
- **Pré-condições:** responsável com estabelecimento cadastrado.
- **Gatilho:** toque em "Meu estabelecimento" no perfil.
- **Fluxo principal:**
  1. O sistema exibe nome, tipo de serviço e endereço do estabelecimento.
  2. O responsável toca em "Editar".
  3. Altera os campos.
  4. Toca em "Salvar alterações" (habilitado somente com mudanças).
  5. O sistema salva e atualiza o painel do responsável.
- **Fluxos alternativos:**
  - A1 (campo obrigatório vazio): mensagem abaixo do campo, botão desabilitado.
  - A2 (falha no servidor): erro com ícone e texto, alterações preservadas.
  - A3 (sem alterações): botão "Salvar alterações" permanece desabilitado.
- **Pós-condições:** dados do estabelecimento atualizados em todo o app.
- **Regras de negócio:** cada responsável edita somente o próprio estabelecimento. Não existe cadastro de um segundo local.
- **Telas:** `design.md` 8.5.