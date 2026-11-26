# design.md — FilaFácil

Guia visual do app. Fonte de verdade para tokens, componentes e estados.

Origem: protótipo do Figma Make "Criar UI do App" (arquivos `src/index.css` e `src/App.tsx`, e especificações `fila-facil-interface.md` e `fila-facil-v2-update.md`). Os valores abaixo foram extraídos desse código.

---

## 1. Direção visual

**Neo-brutalismo acessível para serviços.** Blocos claros, contorno escuro, sombra sólida deslocada, muito espaço em branco, contraste alto e poucos elementos por tela. Transmite clareza, agilidade, confiança e organização.

Não usar: gradientes, brilho, glassmorphism, sombras com desfoque, efeitos 3D, textos pequenos, telas poluídas.

---

## 2. Tokens de cor

Definidos em `shared/design-system/tokens.ts`.

| Token | Hex | Uso |
|---|---|---|
| `bg` | `#FAFAF7` | Fundo principal (nunca branco puro) |
| `ink` | `#172033` | Texto principal, contorno, sombra |
| `card` | `#FFFFFF` | Fundo de cards e inputs |
| `primary` | `#2563EB` | Ação principal, links, destaque |
| `primarySoft` | `#DBEAFE` | Fundo de destaque azul (chip, seleção) |
| `success` | `#16A34A` | Sucesso, fila próxima, "chamar próximo" |
| `successSoft` | `#DCFCE7` | Fundo de sucesso |
| `warning` | `#FBBF24` | Atenção (contorno, ícone) |
| `warningSoft` | `#FEF9C3` | Fundo de aviso |
| `warningText` | `#92400E` | Texto sobre fundo de aviso |
| `danger` | `#DC2626` | Erro, sair da fila, encerrar |
| `dangerSoft` | `#FEE2E2` | Fundo de erro |
| `muted` | `#6B7280` | Texto secundário |
| `mutedSoft` | `#F3F4F6` | Fundo neutro (badge cancelado, "vazio") |
| `disabled` | `#9CA3AF` | Botão desabilitado |
| `border` | `#D1D5DB` | Divisores secundários |
| `inkOnDark` | `#94A3B8` | Texto sobre cabeçalho escuro |

Contraste: texto `ink` sobre `bg` e `card` atende WCAG AA com folga. Ao usar `muted` (`#6B7280`) sobre fundo claro, mantenha tamanho ≥ 14 px. Texto branco sobre `success` (`#16A34A`) e `primary` (`#2563EB`) atende AA para texto de botão em peso 700.

---

## 3. Tipografia

Fonte: **Inter** (400, 500, 600, 700, 800).

| Papel | Tamanho | Peso | Uso |
|---|---|---|---|
| `display` | 56–68 | 800 | Senha em destaque ("A12") |
| `h1` | 26–30 | 800 | Título de tela de auth e saudação |
| `h2` | 22–24 | 800 | Título de tela interna |
| `titleCard` | 16–18 | 700–800 | Nome do estabelecimento, título de card |
| `body` | 15–16 | 400–500 | Texto corrido |
| `label` | 13–14 | 600 | Rótulo de campo |
| `caption` | 12–13 | 500 | Informação secundária (mínimo 12) |
| `badge` | 11–12 | 800 | Texto de badge em CAIXA ALTA, com espaçamento de letras |

Regra de acessibilidade: nenhum texto abaixo de 12 px. Textos de ação e entrada de dados em 15 px ou mais. O protótipo usa 11 px em alguns rótulos: nesta implementação, subir para 12 px.

Letter-spacing: títulos grandes com `-0.5` (ex.: `-0.5px`); badges e rótulos de seção com `+0.5 a +1`.

---

## 4. Espaçamento, raio, borda e sombra

**Grid de espaçamento: múltiplos de 4.** Valores usados: 4, 8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 40, 48.

- Margem horizontal das telas: **20 px** (spec: "aproximadamente 20 px").
- Gap entre cards: 12–16 px.
- Padding interno de card principal: 24 px. Card secundário: 16–18 px.
- Topo das telas com cabeçalho escuro: 52 px (área de status bar).
- Área de toque mínima: **48 × 48 pt**. Botões principais com altura mínima de 52 pt.

### Raios

| Elemento | Raio |
|---|---|
| Card principal (`BubbleCard`) | 20 (spec: 20 a 24) |
| Card secundário (`BubbleCardSm`) | 16 |
| Botão | 14 |
| Input | 12 |
| Badge | 8 |
| Ícone em caixa | 12–14 |
| Avatar, indicador circular | 50% |

### Borda

- Contorno de **2 px**, cor `ink` (exceto estados de destaque, que usam a cor do estado).
- Divisores internos finos: 1–1.5 px em `border`.

### Sombra (neo-brutalismo)

Sombra **sólida, sem blur**, deslocada para baixo e à direita, na cor `ink`.

| Elemento | Deslocamento |
|---|---|
| Card principal | 6 px |
| Botão e card pequeno | 3–4 px |
| Ícone em destaque | 3 px |

**Implementação em React Native:** `shadowRadius: 0` com `shadowOpacity: 1` e `shadowOffset` funciona só no iOS, e no Android `elevation` gera blur. Por isso, usar um componente `HardShadow` que renderiza uma camada `ink` atrás do conteúdo, deslocada e sem blur, nos dois sistemas. Essa camada é `position: absolute` com `top/left` = deslocamento e a mesma borda e raio do elemento.

---

## 5. Fundos

- **Grade pontilhada sutil**: apenas em **Onboarding, Login e Cadastro**. Pontos de `ink` com 1 px, espaçamento de 20 px. Implementar com `react-native-svg` (`Pattern`). Opacidade baixa, para não competir com o conteúdo.
- **Telas operacionais** (dashboards, perfil, meu estabelecimento): fundo `bg` liso, sem grade.
- Cabeçalho escuro (`ink`) é usado nas telas internas de dashboard e perfil para dar hierarquia. Textos sobre ele: branco (título) e `inkOnDark` (subtítulo).

---

## 6. Componentes reutilizáveis

Todos em `shared/components/`. Cada um recebe props tipadas e não contém regra de negócio.

| Componente | Variantes / estados | Notas |
|---|---|---|
| `BubbleCard` | padrão, destaque (cor de contorno), pequeno | Card branco, borda 2 px, sombra 6 px |
| `HardShadow` | — | Camada de sombra sólida (ver seção 4) |
| `Button` | `primary` (azul), `secondary` (branco com contorno), `success` (verde), `danger` (vermelho), `disabled`, `loading` | Altura ≥ 52, texto 16 px peso 700, ícone opcional à esquerda |
| `TextField` | normal, com ícone, com erro, com botão de mostrar senha | Rótulo sempre visível acima do campo; erro com ícone e texto |
| `Badge` | `success`, `warning`, `danger`, `primary`, `muted` | **Sempre com texto**; ícone opcional. Ex.: "EM ANDAMENTO", "ATENDIDO", "CANCELADO", "ABERTA", "ENCERRADA" |
| `SectionLabel` | — | Título de seção em CAIXA ALTA, 12 px, `muted` (ex.: "FINALIZADAS") |
| `InfoRow` | — | Ícone + texto secundário (tempo, endereço, pessoas) |
| `EmptyState` | — | Ícone em círculo + título + subtítulo + CTA opcional |
| `ConfirmModal` | padrão, perigoso | Fundo `ink` com 65% de opacidade; botões "Cancelar" (secundário) e ação (primário ou perigo) |
| `BottomNav` | cliente, responsável | 3 itens: Início, Filas, Perfil. Ícone + texto. Item ativo em `primary` e peso 700 |
| `ScreenHeader` | com voltar, sem voltar | Fundo `ink` nas telas internas |
| `Logo` | `sm`, `md` | Quadrado azul com ícone + "FilaFácil" em 800 |
| `DottedBackground` | — | Só em auth |
| `QueueListItem` | ativa, finalizada, cancelada | Nome, tipo, senha, status (badge) e tempo ou horário |
| `Avatar` | com inicial | Círculo azul com contorno branco |
| `StatTile` | — | Bloco pequeno com ícone, valor grande e legenda (ex.: "12 aguardando") |

---

## 7. Padrões de estado de fila (dashboard)

Usar sempre **ícone + texto + cor**, nunca só cor.

| Estado | Badge | Ícone | Cor de destaque |
|---|---|---|---|
| Fila em andamento (cliente) | EM ANDAMENTO | relógio | `success` |
| Quase sua vez | "É QUASE SUA VEZ" | sino | `success`, card verde |
| Fila aberta (responsável) | ABERTA | círculo | `success` |
| Fila encerrada | ENCERRADA | X | `danger` |
| Atendido (histórico) | ATENDIDO | check | `muted` |
| Cancelado | CANCELADO | X | `danger` |
| Atenção (ex.: pessoa chamada) | CHAMADO | sino | `warning` |

---

## 8. Telas do escopo

### 8.1 Auth

**Onboarding** (grade pontilhada)
- Logo, título "Sua vez, sem precisar esperar no local.", subtítulo "Entre na fila pelo celular e acompanhe tudo em tempo real.", ilustração simples (pessoas, celular, senha), botão primário "Começar", link "Já tenho uma conta".

**Login** (grade pontilhada, card central)
- Tag "ACESSO", título "Entre no FilaFácil", texto "Acompanhe sua vez de onde estiver.", campos E-mail e Senha (com mostrar/ocultar), link "Esqueci minha senha", botão "Entrar", divisor "ou", botão "Entrar com Google" (apenas visual nesta fase), texto "Ainda não tem conta? Criar conta".

**Cadastro** (grade pontilhada, mesmo padrão do Login)
- Tag "CADASTRO", título "Criar conta". Campos: Nome completo, E-mail, Senha, Confirmar senha.
- Seletor de papel com 2 opções em cards: "Sou cliente" (descrição: "Entro em filas pelo celular") e "Sou responsável por uma fila" (descrição: "Gerencio filas de um estabelecimento"). Opção selecionada com contorno e fundo `primarySoft`.
- Botão "Continuar". Se responsável → etapa "Seu estabelecimento"; se cliente → entra no app.
- Link "Já tem conta? Entrar".

**Seu estabelecimento** (somente responsável, etapa 2 de 2)
- Tag "ETAPA 2 DE 2", título "Seu estabelecimento", texto de apoio.
- Campos: Nome do estabelecimento, Tipo de serviço, Endereço resumido. Exemplos de placeholder: "Clínica Vida", "Clínica médica", "Rua das Flores, 42 — Centro".
- Aviso em `warningSoft`: "Você poderá editar essas informações a qualquer momento no seu perfil."
- Botão "Criar conta". Botão voltar para a etapa anterior.

### 8.2 Dashboard — Cliente (tab Início)

- Cabeçalho escuro: "Olá," + nome ("Paulo"), subtítulo "Suas filas de hoje".
- **Card de fila ativa** (BubbleCard de destaque):
  - Nome do local ("Clínica Vida") e tipo ("Consulta médica"). Badge "EM ANDAMENTO".
  - Bloco de senha em `primarySoft`: rótulo "SUA SENHA", valor grande "A12".
  - Dois números em destaque: posição "4º" (legenda "na fila") e tempo "≈18" (legenda "minutos").
  - Texto: "3 pessoas antes de você".
  - Botão primário "Ver acompanhamento" (rota fora de escopo: placeholder).
- Seção "Outras filas": se não houver, `EmptyState` com "Nenhuma outra fila ativa" e "Você está em apenas uma fila no momento."
- Botão flutuante "Entrar em uma fila" (`primary`, sombra sólida), acima do BottomNav (rota fora de escopo: placeholder).
- Estado **sem fila ativa**: `EmptyState` no lugar do card, "Nenhuma fila ativa", CTA "Entrar em uma fila".

### 8.3 Dashboard — Responsável (tab Início)

- Cabeçalho escuro: "Olá," + nome ("Ana"), "Painel de filas · Clínica Vida".
- Card de resumo: nome da fila ("Atendimento geral"), local, badge "ABERTA". Dois `StatTile`: "12 aguardando" e "15 min tempo médio".
- Botão verde "Gerenciar fila" (placeholder fora de escopo) e botão secundário "Criar nova fila" (placeholder).
- Seção "Filas recentes": cards compactos (nome, "N atendidos", badge "ENCERRADA" ou "ABERTA").
- Estado **sem fila**: `EmptyState` "Você ainda não tem filas", CTA "Criar nova fila".
- Estado **sem pessoas aguardando**: card de resumo mostra "0 aguardando" e `EmptyState` curto "Nenhuma pessoa aguardando".

### 8.4 Perfil

- Cabeçalho escuro: título "Perfil", avatar com inicial, nome, e-mail e badge de tipo ("CLIENTE" em `primary`, "RESPONSÁVEL" em `warning`).
- Lista em card único, linhas com ícone + texto + chevron:
  - **Responsável**: "Meu estabelecimento" (primeiro item), "Editar perfil", "Notificações", "Ajuda", "Sair da conta".
  - **Cliente**: "Editar perfil", "Notificações", "Ajuda", "Sair da conta".
- "Sair da conta" em `danger`, sem chevron. Abre confirmação antes de sair (decisão de UX recomendada).

### 8.5 Meu estabelecimento (responsável)

- Cabeçalho escuro com voltar para "Perfil".
- Card com campos Nome do estabelecimento, Tipo de serviço, Endereço resumido. Botão "Editar" no topo do card.
- Botão primário "Salvar alterações" (desabilitado enquanto não há mudança).

### 8.6 Navegação

- Tabs inferiores: **Início, Filas, Perfil** (cliente vê "Minhas Filas" no lugar de "Filas"). Os nomes das abas devem vir do papel do usuário.
- Sem botões técnicos de prévia no topo ("Onboarding", "Login", "Home" etc.). Navegação natural: botões, links e BottomNav.
- Após login/cadastro: redirecionar para `(tabs)`. Ao sair: redirecionar para `onboarding`.

---

## 9. Estados obrigatórios

Toda tela com dados precisa destes estados:

| Estado | Como apresentar |
|---|---|
| Carregando | Skeleton simples em `mutedSoft` ou `ActivityIndicator` em `primary`, com texto "Carregando…" |
| Vazio | `EmptyState` com ícone, título e CTA |
| Erro | Card com `dangerSoft`, ícone de alerta e texto ("Não foi possível carregar. Tente novamente.") + botão "Tentar de novo" |
| Sucesso | Confirmação (modal ou card): "Fila criada com sucesso!", "Pronto! Sua senha é A12", "Saída da fila confirmada" |
| Saída da fila confirmada | Feedback com ícone de check e texto |
| Fila encerrada | Badge ENCERRADA e card com aviso |
| Nenhuma fila ativa (cliente) | `EmptyState` com CTA |

---

## 10. Copy (pt-BR)

- Linguagem simples, frases curtas, verbo no infinitivo em botões ("Entrar", "Criar conta", "Salvar").
- Evitar termos técnicos ("token", "API", "sincronizar", "payload").
- Mensagens de erro dizem o que aconteceu e o que fazer: "E-mail ou senha incorretos." e não "Erro 401".
- Datas e horários no formato "Hoje, 10:32" / "Ontem, 08:15".
- Tempo: "≈18 min", "15 min", "Aguarda há 12 min".
- Usar conteúdo fictício realista: "Clínica Vida", "Paulo Douglas", "Ana Rodrigues", "Rua das Flores, 42 — Centro".

---

## 11. Ícones

Biblioteca: `lucide-react-native`. Tamanhos: 16 (dentro de texto), 18–20 (botões e linhas), 22–26 (BottomNav e destaques), 32–36 (ícones de estado).

Mapeamento sugerido: início `Home`, filas `List`, perfil `User`, cliente `User`, responsável `Building2`, relógio `Clock`, localização `MapPin`, pessoas `Users`, tempo médio `Timer`, sino `Bell`, sucesso `CheckCircle`, erro `XCircle`, alerta `AlertCircle`, mostrar senha `Eye`/`EyeOff`, sair `LogOut`, editar `Edit3`, adicionar `Plus`, chevron `ChevronRight`, voltar `ArrowLeft`.

Ícone sempre com texto quando comunicar ação ou status.

---

## 12. Acessibilidade (checklist rápido)

- [ ] Contraste de texto ≥ 4.5:1 (corpo) e ≥ 3:1 (texto grande e contornos).
- [ ] Alvos de toque ≥ 48 pt.
- [ ] Nenhum texto < 12 px.
- [ ] Status com ícone + texto.
- [ ] Campos com rótulo visível (não só placeholder).
- [ ] Erros de formulário com ícone e texto, próximos do campo.
- [ ] Botões com `accessibilityRole="button"` e `accessibilityLabel` quando o texto não for suficiente.
- [ ] Ordem de foco/leitura coerente (título primeiro).
- [ ] Respeitar `Dynamic Type`/escala de fonte do sistema sem quebrar layout (testar com fonte grande).

---

## 13. Ajustes em relação ao protótipo

O protótipo é uma referência visual e funcional, não um código a copiar. Mudanças obrigatórias na implementação:

1. Remover o seletor de telas do topo (é controle de prévia, não UI).
2. Trocar o `useState` de tela por rotas do Expo Router.
3. Subir textos de 11 px para 12 px no mínimo.
4. Tornar a navegação por papel real (tabs e home conforme a sessão), não por um estado fixo.
5. "Sair da conta" passa a pedir confirmação.
6. Dados fictícios saem de dentro das telas e vêm do service (mock).