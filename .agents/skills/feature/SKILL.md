---
name: feature
description: Implementar uma tela ou fluxo do FilaFácil ponta a ponta (rota Expo Router, service, componentes, estados e critérios de aceite). Use quando o usuário pedir para implementar, criar ou completar uma tela, fluxo, iteração do plano de ação ou funcionalidade do app mobile.
---

# Skill: feature

Use esta skill para entregar uma feature completa e pronta para Expo Go. Ela cobre tela, dados, estados e verificação. Para o padrão de código, siga também `code-design`. Para o visual, siga `design`.

## Antes de começar

1. Leia `AGENTS.md` (escopo, estrutura, regras) e `docs/plano-de-acao.md`.
2. Identifique a **iteração atual** no plano. Se o pedido estiver fora do escopo, pare e avise.
3. Leia a seção da tela em `design.md` (seção 8) e a seção 9 (estados).
4. Liste o que já existe em `shared/components`, `shared/api` e `shared/session`. Reutilize antes de criar.
5. Se faltar informação de contrato da API, use o mock do service e registre a pendência no plano. Não invente endpoints como se fossem oficiais.

## Passo a passo

### 1. Definir a rota
- Crie o arquivo em `src/app` no grupo certo: `(auth)`, `(tabs)` ou uma rota avulsa.
- O arquivo de rota só compõe: importa a tela/componente e exporta o default.
- Para botão que leva a algo fora de escopo, aponte para `src/app/placeholders/` (tela simples "Em breve" com botão voltar).

### 2. Definir o contrato de dados
- Tipos (DTO e modelo de tela) em `shared/api/types.ts`.
- Service em `shared/api/<dominio>.service.ts` com função tipada que retorna `Promise<T>`.
- Mock: a função retorna dados fictícios realistas em pt-BR, com um pequeno atraso (`await delay(300)`), atrás da mesma assinatura.
- Erros: o service lança um erro tipado (`ApiError`) com mensagem amigável.

### 3. Criar o hook de tela (quando houver estado)
- `use<Feature>` em `shared/hooks/` ou na pasta da feature, responsável por carregar dados, expor `status` (`idle | loading | success | empty | error`) e ações.
- Tela consome o hook. Nenhum `fetch` ou regra de negócio dentro do JSX.

### 4. Montar a UI
- Use componentes de `shared/components`. Se faltar um, crie-o seguindo `design.md` seção 6.
- Cores, tamanhos, raios e sombras vêm de `shared/design-system/tokens.ts`.
- Implemente **todos** os estados de `design.md` seção 9 que se aplicam à tela.
- Respeite as margens de 20 px e a hierarquia: título, destaque principal, ações.

### 5. Ação primária e navegação
- Uma ação primária por bloco, com texto claro e alvo ≥ 52 pt.
- Navegação com `router.push`, `router.replace` (após login/cadastro e logout) e `router.back`.

### 6. Verificar (obrigatório antes de encerrar)
- `npx tsc --noEmit` sem erros.
- Lint sem erros novos.
- Teste manual no Expo Go: fluxo feliz, estado vazio, erro (forçar falha no mock), voltar e navegar pelas tabs.
- Comparar visualmente com o protótipo e com `design.md`.

## Critérios de aceite (checklist)

- [ ] Rota criada no grupo correto e acessível pela navegação natural
- [ ] Sem chamada de rede no arquivo de rota ou no JSX
- [ ] Service tipado em `shared/api`, com mock trocável
- [ ] Estados loading, vazio, erro e sucesso tratados quando aplicável
- [ ] Nenhuma cor, fonte ou sombra hardcoded fora de tokens
- [ ] Textos em pt-BR, sem termos técnicos
- [ ] Alvos de toque ≥ 48 pt, textos ≥ 12 px
- [ ] Status com ícone + texto
- [ ] Sem botões técnicos de prévia na UI
- [ ] `tsc` limpo e teste no Expo Go feito

## Entrega

Ao terminar, responda em poucas linhas: o que foi feito, arquivos criados ou alterados, pendências (ex.: "aguardando contrato real do endpoint de login") e a iteração atualizada no plano. Não cole o código inteiro na resposta.