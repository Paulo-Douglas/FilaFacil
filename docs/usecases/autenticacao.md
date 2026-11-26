# Autenticação - casos de uso

---

## UC-AUT-01 - Visualizar onboarding

- **Ator:** Visitante
- **Prioridade:** Alta
- **Iteração:** 4
- **Pré-condições:** usuário sem sessão ativa.
- **Gatilho:** abertura do app sem sessão.
- **Fluxo principal:**
  1. O sistema exibe a tela de onboarding com logo, título, subtítulo e ilustração.
  2. O visitante toca em "Começar" e segue para o cadastro (UC-AUT-04).
  3. Ou toca em "Já tenho uma conta" e segue para o login (UC-AUT-02).
- **Fluxos alternativos:**
  - A1: se já existir sessão válida, o sistema pula o onboarding e vai para o painel (UC-AUT-09).
- **Pós-condições:** o visitante escolheu o caminho de entrada.
- **Regras de negócio:** a grade pontilhada aparece somente nesta tela, no login e no cadastro.
- **Telas:** `design.md` 8.1 (Onboarding).

---

## UC-AUT-02 - Fazer login

- **Ator:** Cliente ou Responsável
- **Prioridade:** Alta
- **Iteração:** 4
- **Pré-condições:** o usuário possui conta cadastrada.
- **Gatilho:** toque em "Entrar" na tela de login.
- **Fluxo principal:**
  1. O usuário informa e-mail e senha.
  2. O sistema valida o formato do e-mail e se os campos estão preenchidos.
  3. O botão "Entrar" fica habilitado.
  4. O usuário toca em "Entrar".
  5. O sistema mostra o estado de carregamento no botão.
  6. O sistema autentica e guarda o token de forma segura.
  7. O sistema redireciona para o painel (UC-DSH-01 ou UC-DSH-03, conforme o papel).
- **Fluxos alternativos:**
  - A1 (campo inválido): e-mail sem formato válido. Mostra mensagem com ícone e texto abaixo do campo. Botão continua desabilitado.
  - A2 (credencial incorreta): mostra "E-mail ou senha incorretos." e mantém o e-mail preenchido.
  - A3 (sem conexão): mostra "Não foi possível entrar. Verifique sua conexão e tente de novo."
  - A4 (mostrar senha): o usuário alterna a visibilidade da senha pelo ícone de olho.
- **Pós-condições:** em sucesso, a sessão fica ativa e o usuário está no painel. Em falha, nenhuma sessão é criada.
- **Regras de negócio:** o token nunca é salvo em armazenamento comum; usa armazenamento seguro do dispositivo.
- **Telas:** `design.md` 8.1 (Login).

---

## UC-AUT-03 - Recuperar senha

- **Ator:** Cliente ou Responsável
- **Prioridade:** Média
- **Iteração:** Previsto (apenas visual nesta fase)
- **Pré-condições:** o usuário possui conta.
- **Gatilho:** toque em "Esqueci minha senha".
- **Fluxo principal (previsto):**
  1. O usuário informa o e-mail.
  2. O sistema envia instruções de recuperação.
  3. O usuário define nova senha.
- **Fluxos alternativos:** e-mail não cadastrado (mensagem genérica, sem revelar se a conta existe).
- **Pós-condições (previsto):** nova senha definida e login liberado.
- **Regras de negócio:** nesta fase, o link existe na tela, mas não executa o fluxo.
- **Telas:** `design.md` 8.1 (Login).

---

## UC-AUT-04 - Criar conta de cliente

- **Ator:** Visitante
- **Prioridade:** Alta
- **Iteração:** 5
- **Pré-condições:** usuário sem sessão.
- **Gatilho:** toque em "Começar" (onboarding) ou "Criar conta" (login).
- **Fluxo principal:**
  1. O visitante preenche nome completo, e-mail, senha e confirmação de senha.
  2. Seleciona "Sou cliente".
  3. Toca em "Continuar".
  4. O sistema valida os campos e cria a conta com papel cliente.
  5. O sistema redireciona para o painel do cliente (UC-DSH-01).
- **Fluxos alternativos:**
  - A1 (campo vazio): mensagem abaixo do campo.
  - A2 (e-mail já cadastrado): "Já existe uma conta com este e-mail. Quer entrar?", com link para o login.
  - A3 (senhas diferentes): "As senhas não coincidem."
  - A4 (senha curta): "A senha precisa ter pelo menos 8 caracteres."
- **Pós-condições:** conta de cliente criada e sessão iniciada.
- **Regras de negócio:** senha com no mínimo 8 caracteres; papel definido no cadastro e não alterado depois.
- **Telas:** `design.md` 8.1 (Cadastro).

---

## UC-AUT-05 - Criar conta de responsável

- **Ator:** Visitante
- **Prioridade:** Alta
- **Iteração:** 5 e 6
- **Pré-condições:** usuário sem sessão.
- **Gatilho:** toque em "Criar conta" ou "Começar", com a opção "Sou responsável por uma fila" selecionada.
- **Fluxo principal:**
  1. O visitante preenche os dados básicos (UC-AUT-04, passos 1 a 3) e seleciona "Sou responsável por uma fila".
  2. Toca em "Continuar".
  3. O sistema valida os campos e segue para a etapa "Seu estabelecimento" (UC-AUT-06).
- **Fluxos alternativos:**
  - A1: validações iguais às do UC-AUT-04.
  - A2: o visitante volta para o cadastro e troca o papel. Os dados digitados são preservados.
- **Pós-condições:** dados básicos guardados temporariamente até a conclusão da etapa 2.
- **Regras de negócio:** a conta de responsável só é criada de fato ao concluir a etapa 2. Se o visitante sair antes, nada é salvo.
- **Telas:** `design.md` 8.1 (Cadastro e Seu estabelecimento).

---

## UC-AUT-06 - Cadastrar estabelecimento

- **Ator:** Visitante (concluindo cadastro de responsável)
- **Prioridade:** Alta
- **Iteração:** 6
- **Pré-condições:** dados básicos preenchidos no UC-AUT-05.
- **Gatilho:** chegada à etapa "Seu estabelecimento".
- **Fluxo principal:**
  1. O visitante preenche nome do estabelecimento, tipo de serviço e endereço resumido.
  2. Toca em "Criar conta".
  3. O sistema cria a conta de responsável e o estabelecimento vinculado.
  4. O sistema inicia a sessão e redireciona para o painel do responsável (UC-DSH-03).
- **Fluxos alternativos:**
  - A1 (campo obrigatório vazio): mensagem abaixo do campo.
  - A2 (voltar): o visitante retorna ao cadastro com os dados preservados.
  - A3 (falha no servidor): mostra erro com ícone e texto, e mantém os dados digitados.
- **Pós-condições:** responsável com um estabelecimento vinculado.
- **Regras de negócio:** cada responsável tem exatamente um estabelecimento nesta fase. Não há opção de cadastrar vários.
- **Telas:** `design.md` 8.1 (Seu estabelecimento).

---

## UC-AUT-07 - Entrar com Google

- **Ator:** Cliente ou Responsável
- **Prioridade:** Média
- **Iteração:** Previsto (apenas visual nesta fase)
- **Pré-condições:** nenhuma.
- **Gatilho:** toque em "Entrar com Google".
- **Fluxo principal (previsto):** autenticação pelo provedor Google e criação ou vínculo da conta.
- **Regras de negócio:** nesta fase, o botão existe apenas visualmente.
- **Telas:** `design.md` 8.1 (Login).

---

## UC-AUT-08 - Sair da conta

- **Ator:** Cliente ou Responsável
- **Prioridade:** Alta
- **Iteração:** 7 e 10
- **Pré-condições:** sessão ativa.
- **Gatilho:** toque em "Sair da conta" no perfil.
- **Fluxo principal:**
  1. O sistema abre a confirmação "Sair da conta?".
  2. O usuário toca em "Sair da conta".
  3. O sistema encerra a sessão e apaga o token armazenado.
  4. O sistema redireciona para o onboarding.
- **Fluxos alternativos:**
  - A1: o usuário toca em "Cancelar" e permanece no perfil.
- **Pós-condições:** nenhuma sessão ativa no dispositivo.
- **Regras de negócio:** a saída pede confirmação, por ser uma ação que interrompe o uso do app.
- **Telas:** `design.md` 8.4 (Perfil).

---

## UC-AUT-09 - Restaurar sessão ao abrir o app

- **Ator:** Sistema
- **Prioridade:** Alta
- **Iteração:** 3
- **Pré-condições:** existe um token salvo no dispositivo.
- **Gatilho:** abertura do app.
- **Fluxo principal:**
  1. O sistema lê o token salvo.
  2. O sistema recupera os dados do usuário e o papel.
  3. O sistema redireciona para as tabs (UC-NAV-01).
- **Fluxos alternativos:**
  - A1 (sem token): redireciona para o onboarding.
  - A2 (token expirado ou inválido): limpa o token e redireciona para o login, com a mensagem "Sua sessão expirou. Entre de novo."
- **Pós-condições:** sessão restaurada ou encerrada, conforme o caso.
- **Regras de negócio:** o usuário não precisa informar a senha a cada abertura enquanto a sessão for válida.