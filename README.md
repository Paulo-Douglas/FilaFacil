# Relatório de atividades — FilaFácil

**Disciplina:** Programação para Dispositivos Móveis
**Projeto:** FilaFácil, aplicativo de filas virtuais
**Equipe:** [confirmar]
**Período:** [confirmar]

---

## 1. Introdução

O FilaFácil é um aplicativo mobile que permite a clientes entrar em filas de estabelecimentos pelo celular e acompanhar a própria vez, e a responsáveis gerenciar essas filas. Este relatório documenta as atividades realizadas no desenvolvimento das telas de autenticação, painel inicial, perfil e navegação.

## 2. Escopo

Nesta etapa, foram implementados os fluxos de:

- autenticação completa (onboarding, login e cadastro com escolha de papel);
- painel inicial, com visões distintas para cliente e responsável;
- perfil do usuário e dados do estabelecimento;
- navegação principal por abas.

Ficaram fora desta etapa: entrar em uma fila por QR code ou código, acompanhamento em tempo real, gerenciamento de filas (chamar, iniciar, finalizar) e integração com backend real.

## 3. Atividade 1 — Definição das entidades

A partir dos casos de uso, foram identificadas as seguintes entidades:

| Entidade | Descrição | Casos de uso relacionados |
|---|---|---|
| Usuario | Pessoa com conta no app, cliente ou responsável | UC-AUT-02, UC-AUT-04, UC-AUT-05, UC-PER-01, UC-PER-02 |
| Estabelecimento | Local atendido, vinculado a um responsável | UC-AUT-06, UC-DSH-03, UC-PER-03 |
| Fila | Fila de atendimento de um estabelecimento | UC-DSH-01, UC-DSH-02, UC-DSH-03, UC-DSH-04 |
| Senha | Registro de um cliente em uma fila (entrada na fila) | UC-DSH-01, UC-DSH-02 |

Relacionamentos:

- Um Usuário com papel responsável possui **um** Estabelecimento.
- Um Estabelecimento possui várias Filas.
- Uma Fila possui várias Senhas.
- Um Usuário cliente pode ter várias Senhas, em filas diferentes.

## 4. Atividade 2 — Campos e dados simulados

### 4.1 Campos

**Usuario**

| Campo | Tipo | Observação |
|---|---|---|
| id | string | identificador único |
| nome | string | nome completo |
| email | string | único |
| papel | "cliente" \| "responsavel" | definido no cadastro |
| criadoEm | data | |

**Estabelecimento**

| Campo | Tipo | Observação |
|---|---|---|
| id | string | |
| responsavelId | string | referência a Usuario |
| nome | string | |
| tipoServico | string | ex.: "Clínica médica" |
| endereco | string | endereço resumido |

**Fila**

| Campo | Tipo | Observação |
|---|---|---|
| id | string | |
| estabelecimentoId | string | |
| nome | string | ex.: "Atendimento geral" |
| status | "aberta" \| "encerrada" | |
| tempoMedioMin | número | tempo médio de atendimento |

**Senha**

| Campo | Tipo | Observação |
|---|---|---|
| id | string | |
| filaId | string | |
| clienteId | string | referência a Usuario |
| numero | string | ex.: "A12" |
| posicao | número | posição atual |
| status | "aguardando" \| "em_andamento" \| "atendido" \| "cancelado" | |
| entradaEm | data | |

[confirmar: campos reais no código, incluindo nomes em inglês ou português]

### 4.2 Dados simulados (mock)

Como o backend não estava disponível, os dados foram simulados em serviços com a mesma assinatura que terá a API real. Exemplo:

```ts
const usuarios = [
  { id: 'u1', nome: 'Paulo Douglas', email: 'paulo@email.com', papel: 'cliente' },
  { id: 'u2', nome: 'Ana Rodrigues', email: 'ana@clinicavida.com', papel: 'responsavel' },
];

const estabelecimentos = [
  { id: 'e1', responsavelId: 'u2', nome: 'Clínica Vida', tipoServico: 'Clínica médica',
    endereco: 'Rua das Flores, 42 — Centro' },
];

const filas = [
  { id: 'f1', estabelecimentoId: 'e1', nome: 'Atendimento geral', status: 'aberta', tempoMedioMin: 15 },
  { id: 'f2', estabelecimentoId: 'e1', nome: 'Coleta de exames', status: 'encerrada', tempoMedioMin: 8 },
];

const senhas = [
  { id: 's1', filaId: 'f1', clienteId: 'u1', numero: 'A12', posicao: 4, status: 'aguardando' },
];
```

[confirmar: quantidade e conteúdo reais dos dados mockados]

## 5. Atividade 3 — Design das telas

O design foi definido com base em um estilo neo-brutalista acessível, com contornos escuros, sombras sólidas deslocadas e alto contraste.

- **Paleta**: fundo claro, texto escuro, azul como cor principal, verde para sucesso, amarelo para atenção e vermelho para erro.
- **Tipografia**: Inter, com títulos em peso forte e textos com no mínimo 12 px.
- **Componentes principais**: cards com sombra sólida, botões primários e secundários, campos com rótulo visível, badges com texto e ícone, estados vazios e de erro.
- **Estados**: cada tela prevê carregamento, vazio, erro e sucesso.
- **Acessibilidade**: alvos de toque de no mínimo 48 pt, status sempre com ícone e texto, nunca só cor.

Telas definidas por entidade:

| Tela | Entidades exibidas |
|---|---|
| Onboarding, Login, Cadastro | Usuario |
| Seu estabelecimento | Estabelecimento |
| Painel do cliente | Senha, Fila |
| Painel do responsável | Fila, Senha |
| Perfil e Meu estabelecimento | Usuario, Estabelecimento |

[confirmar: incluir capturas de tela das telas implementadas]

## 6. Atividade 4 — Implementação das telas e da navegação

**Navegação.** O roteamento usa Expo Router, com rotas organizadas por grupos: `(auth)` para entrada e cadastro e `(tabs)` para as telas internas. A barra inferior tem três abas (Início, Filas e Perfil), e o rótulo da segunda aba muda conforme o papel. Uma verificação de sessão decide, ao abrir o app, se o usuário vai para a autenticação ou para as abas.

**Telas.** Foram implementadas as telas de onboarding, login, cadastro (com escolha de papel), etapa do estabelecimento, painel do cliente, painel do responsável, perfil e meu estabelecimento. Ações fora do escopo levam a uma tela "Em breve".

**Organização do código.** O código foi separado em camadas: as rotas apenas compõem telas, os componentes reutilizáveis ficam em uma pasta compartilhada, e as chamadas de dados passam por uma camada de serviços, o que facilita trocar os dados simulados pela API real.

[confirmar: decisões técnicas específicas, dificuldades encontradas e como foram resolvidas]

## 7. Dificuldades e aprendizados

[preencher com as dificuldades reais da equipe]

## 8. Conclusão

[preencher]

## 9. Próximos passos

- Integrar com backend real, substituindo os dados simulados.
- Implementar entrada em filas por QR code ou código.
- Implementar acompanhamento em tempo real da posição.
- Implementar gerenciamento de filas pelo responsável.