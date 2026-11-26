---
name: design
description: Aplicar o design visual do FilaFácil (neo-brutalismo acessível para serviços) em telas e componentes React Native: tokens, cards com sombra sólida, tipografia, estados, copy em pt-BR e acessibilidade. Use ao criar ou ajustar qualquer tela ou componente visual do app.
---

# Skill: design

Use esta skill para qualquer trabalho visual no FilaFácil. A referência completa está em `design.md`. Esta skill é o checklist de execução.

## Princípios

1. **Clareza antes de estética.** Uma ação principal por bloco. Pouco texto, texto legível.
2. **Contraste alto.** Contorno escuro, texto `ink`, fundo `bg` ou `card`.
3. **Neo-brutalismo controlado.** Sombra sólida deslocada, sem blur. Nada de gradiente, brilho ou 3D.
4. **Ícone com texto.** Sempre que o ícone comunicar ação ou status.
5. **Mobile first.** Tela de 390 × 844. Conteúdo ocupa a largura toda com margem de 20 px.

## Antes de desenhar uma tela

- [ ] Identifiquei o papel (cliente ou responsável) e se a tela é de auth, dashboard, perfil ou outra
- [ ] Defini o destaque principal (ex.: senha e posição no acompanhamento, card de fila no dashboard)
- [ ] Listei os estados: vazio, carregando, erro, sucesso
- [ ] Decidi se tem grade pontilhada (somente auth) ou fundo liso (operacional)
- [ ] Confirmei que a tela não tem botão técnico de prévia

## Layout

- Margem horizontal: 20 px. Espaço entre blocos: 16 a 24 px.
- Cabeçalho escuro (`ink`) em telas internas, com título em branco e subtítulo em `inkOnDark`.
- Auth: conteúdo em card central, com grade pontilhada de fundo.
- Operacional: fundo `bg` liso, cards empilhados.
- BottomNav fixo no rodapé, com espaço no fim do conteúdo (padding-bottom) para não cobrir o último item.
- Botão flutuante, se houver, fica acima do BottomNav, sem cobrir texto.
- Nenhum elemento ultrapassa 390 px. Teste em tela pequena (SE) e com fonte maior.

## Componentes visuais

Use sempre os de `shared/components` (ver `design.md` seção 6). Ordem de preferência: componente existente → variante de componente existente → novo componente.

| Precisa de | Use |
|---|---|
| Container de conteúdo | `BubbleCard` (principal) ou `BubbleCardSm` |
| Ação | `Button` com variante certa: `primary` (principal), `secondary` (alternativa), `success` (chamar, iniciar, confirmar fila), `danger` (sair, encerrar) |
| Campo | `TextField` com rótulo visível e erro abaixo |
| Status | `Badge` com texto em caixa alta |
| Lista de filas | `QueueListItem` |
| Confirmação destrutiva | `ConfirmModal` com "Cancelar" e ação perigosa |
| Lista vazia | `EmptyState` com CTA |
| Informação curta (tempo, endereço) | `InfoRow` |

## Tipografia e cor

- Fonte Inter. Títulos pesados (800), corpo 15–16, legenda 12–13.
- Sempre `ink` para texto principal. `muted` para secundário, só com tamanho ≥ 14 px.
- `primary` para ação e link. `success` para sucesso e fila próxima. `warning` para atenção (com texto em `warningText`). `danger` para erro e saída.
- Nunca use cor sozinha para status. Acompanhe de ícone e palavra.

## Destaques de informação de fila

Posição na fila e tempo estimado são o destaque máximo. Na tela de acompanhamento e no card de fila ativa:

- Senha em tamanho grande (56 a 68), peso 800.
- Posição e tempo em blocos separados, com número em 24–28 e legenda pequena.
- Fundo de destaque (`primarySoft` ou `successSoft` no estado "quase sua vez").

## Copy

- Português do Brasil, frases curtas, verbos no infinitivo nos botões.
- Mensagens de erro explicam e orientam: "Não foi possível entrar. Verifique sua conexão e tente de novo."
- Estados positivos com confirmação clara: "Fila criada com sucesso!", "Pronto! Sua senha é A12".
- Dados fictícios realistas, sem nomes genéricos como "Teste" ou "Lorem".

## Acessibilidade

- Alvos ≥ 48 pt. Botão principal ≥ 52 pt.
- Textos ≥ 12 px. Corpo ≥ 15 px.
- Contraste AA. Nunca texto `muted` pequeno sobre fundo colorido.
- `accessibilityRole` em botões, links e switches. `accessibilityLabel` quando o texto visível não basta.
- Campos com rótulo visível, não só placeholder.
- Foco e leitura seguem a ordem visual.

## Sombras e bordas (implementação)

- Contorno 2 px `ink`. Raio 20 no card principal, 16 no secundário, 14 no botão, 12 no input.
- Sombra com `HardShadow`: camada `ink` atrás, deslocada 6 px (card), 3–4 px (botão ou card pequeno), sem blur.
- Não usar `shadowRadius` com valor > 0 nem `elevation` para o efeito visual.

## Verificação visual

Antes de encerrar, confira na tela:

- [ ] Hierarquia clara: destaque principal visível em 1 olhar
- [ ] Uma ação primária por bloco
- [ ] Estados vazio, erro e sucesso implementados
- [ ] Contorno e sombra consistentes com o card de referência
- [ ] Fundo certo (grade só em auth)
- [ ] Sem texto abaixo de 12 px e sem texto cortado
- [ ] Mesmo visual em iOS e Android no Expo Go