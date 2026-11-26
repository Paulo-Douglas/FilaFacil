---
name: code-design
description: Padrões de código do FilaFácil (React Native, Expo Router e TypeScript): organização de componentes, tipagem, separação de camadas, tokens, tratamento de erro e performance. Use ao escrever, revisar ou refatorar qualquer código do app.
---

# Skill: code-design

Padrões obrigatórios para qualquer arquivo de código do FilaFácil. Use junto com `feature` (o que construir) e `design` (como aparência e estados).

## 1. Camadas

| Camada | Onde | Pode fazer | Não pode fazer |
|---|---|---|---|
| Rotas | `src/app` | Compor telas, ler params, navegar | Chamar API, calcular regra |
| Telas/hooks | `src/app` ou feature | Usar hooks e componentes | `fetch` direto |
| Componentes | `shared/components` | Renderizar, receber props | Chamar API, conhecer regra de negócio |
| Serviços | `shared/api` | Chamar HTTP ou mock, mapear DTO | Conhecer JSX |
| Sessão | `shared/session` | Guardar usuário, papel e token | Renderizar UI |
| Tokens | `shared/design-system` | Exportar valores visuais | Ter lógica |

Fluxo de dependência: rota → tela/hook → componente, e hook → service. Nunca o contrário.

## 2. Nomes

- Arquivos de componente: `PascalCase.tsx` (ex.: `BubbleCard.tsx`). Arquivos de rota: `kebab-case.tsx`. Services: `dominio.service.ts`.
- Componente, tipo e interface: `PascalCase`. Props: `<Nome>Props`.
- Função, variável, hook: `camelCase`. Hooks começam com `use`.
- Constante de configuração: `UPPER_SNAKE_CASE` (ex.: `API_BASE_URL`).
- Booleanos: `isLoading`, `hasQueue`, `canSubmit`.
- Evite abreviações (`usr`, `btn`, `res`). Exceção: `id`.

## 3. TypeScript

- `strict: true`. Sem `any`. Se o tipo for desconhecido, use `unknown` e estreite.
- Tipe as props e o retorno das funções exportadas.
- Use `type` para unions e DTOs, `interface` para props de componente.
- Modele estados com union, não com flags soltas:

```ts
type QueueStatus = 'idle' | 'loading' | 'success' | 'empty' | 'error';
type UserRole = 'cliente' | 'responsavel';
```

- Use `satisfies` ou tipo explícito em objetos de configuração e tokens.

## 4. Componentes

- Função nomeada, exportada. Sem classes.
- Props pequenas e explícitas. Evite `...rest` que vaze props inesperadas, a não ser em wrappers de `Pressable`/`View`.
- Variantes por union de string, não por booleanos encadeados:

```tsx
type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger';
interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
}
```

- Estilo com `StyleSheet.create` e valores do token. Sem objetos de estilo novos a cada render dentro de listas.
- Não crie componente dentro de componente (perde estado e recria a cada render).
- Extraia subárvore quando o JSX passar de ~80 linhas ou repetir padrão.

## 5. Tokens e estilo

- Nenhum hex, tamanho de fonte, raio ou sombra literal em tela.
- Importe de `@shared/design-system/tokens`.
- Para sombra sólida, use o componente `HardShadow`. Não replique a lógica em cada tela.

## 6. Dados e serviços

- Um service por domínio: `auth`, `establishment`, `queue`, `user`.
- Função retorna DTO tipado. Mapeie DTO → modelo de tela quando a forma for diferente.
- Erros:

```ts
export class ApiError extends Error {
  constructor(message: string, public readonly status?: number) {
    super(message);
    this.name = 'ApiError';
  }
}
```

- A mensagem exibida ao usuário é pt-BR e amigável. O detalhe técnico fica em log, não na UI.
- Mock e API real têm a mesma assinatura. A troca acontece em um único lugar (ex.: flag em `shared/api/config.ts`).

## 7. Estado e efeitos

- Estado local para UI simples (modal aberto, campo digitado).
- Contexto (`shared/session`) só para o que é global: usuário, papel, token.
- `useEffect` apenas para sincronizar com o mundo externo. Para carregar dados, prefira o hook de feature.
- Sempre trate cancelamento ao desmontar (flag `isActive` ou `AbortController`).
- Formulários: estado controlado, validação antes de chamar o service, botão desabilitado enquanto inválido ou carregando.

## 8. Navegação (Expo Router)

- Use `router.push`, `router.replace`, `router.back`. Após login, cadastro e logout, use `replace` para não voltar à tela de auth.
- Parâmetros tipados. Não passe objetos grandes por parâmetro de rota; passe o `id` e busque.
- Rotas de grupo `(auth)` e `(tabs)` com `_layout.tsx` próprio.

## 9. Listas e performance

- Listas com mais de ~10 itens: `FlatList` com `keyExtractor` estável (id, não índice) e `renderItem` memoizado.
- `React.memo` em itens de lista e componentes puros que recebem props estáveis. Não memoize tudo.
- Imagens e SVG: tamanho fixo, sem re-renderizar a cada tick.
- Evite `ScrollView` com muitos filhos para listas longas.

## 10. Erros e robustez

- Toda chamada de service é tratada: loading, sucesso, erro. Nunca deixe promessa sem `catch`.
- Campos de texto: trim antes de validar e de enviar.
- Dados do servidor podem vir incompletos. Trate `undefined` e `null` na UI (ex.: "Endereço não informado").

## 11. Comentários e documentação

- Comentário explica o **porquê**, não o **o quê**.
- Não deixe `console.log` no código final. Use um logger simples se precisar.
- Não deixe `TODO` sem referência ao item do plano (ex.: `// TODO(iter-3): trocar mock por endpoint de login`).

## 12. Checklist de revisão

- [ ] Camadas respeitadas (rota não chama API, componente não chama API)
- [ ] Tipos sem `any`, unions para estados
- [ ] Tokens em vez de valores literais
- [ ] Estados de loading, vazio, erro e sucesso
- [ ] Sem `console.log`, sem código morto, sem import não usado
- [ ] Nomes em inglês no código, textos em pt-BR na UI
- [ ] `npx tsc --noEmit` limpo