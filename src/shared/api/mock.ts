import {
  isValidQueueCode,
  normalizeQueueCode,
  QUEUE_CODE_ALPHABET,
  QUEUE_CODE_LENGTH,
} from '@shared/validation';
import { ApiError } from './client';
import type {
  ClientQueue,
  ClientQueues,
  CreateEstablishmentInput,
  CreateQueueInput,
  Establishment,
  LoginInput,
  Queue,
  QueueTicket,
  RegisterInput,
  Session,
  UpdateEstablishmentInput,
  UpdateProfileInput,
  User,
  UserProfile,
} from './types';

export function delay(milliseconds = 300): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function copy<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();

/** Fila guardada no mock; contagens e dados do cliente são calculados a partir das senhas. */
type MockQueue = Pick<
  Queue,
  | 'id'
  | 'establishmentId'
  | 'name'
  | 'serviceType'
  | 'status'
  | 'averageMinutes'
  | 'servedCount'
  | 'closedAt'
  | 'updatedAt'
> & { code: string };

interface MockTicket extends QueueTicket {
  queueId: string;
  clientId: string | null;
}

const SEED_NAMES = [
  'Carlos Souza', 'Mariana Alves', 'João Pereira', 'Fernanda Costa', 'Lucas Martins', 'Juliana Rocha',
  'Rafael Nunes', 'Camila Dias', 'Pedro Gomes', 'Larissa Melo', 'Bruno Cardoso', 'Aline Ribeiro',
];

function seedTickets(queueId: string, firstNumber: number, count: number): MockTicket[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `${queueId}-${firstNumber + index}`,
    queueId,
    clientId: null,
    code: ticketCode(firstNumber + index),
    clientName: SEED_NAMES[index % SEED_NAMES.length],
    status: 'aguardando',
    createdAt: minutesAgo((count - index) * 5),
  }));
}

function ticketCode(number: number): string {
  return `A${String(number).padStart(2, '0')}`;
}

interface MockState {
  users: User[];
  passwords: Record<string, string>;
  establishments: Establishment[];
  queues: MockQueue[];
  tickets: MockTicket[];
  currentUserId: string | null;
}

const state: MockState = {
  users: [
    { id: 'usr-paulo', name: 'Paulo Douglas', email: 'paulo@email.com', role: 'cliente' },
    { id: 'usr-ana', name: 'Ana Rodrigues', email: 'ana@email.com', role: 'responsavel' },
    { id: 'usr-bia', name: 'Beatriz Lima', email: 'bia@email.com', role: 'responsavel' },
  ],
  passwords: {
    'paulo@email.com': 'senha123',
    'ana@email.com': 'senha123',
    'bia@email.com': 'senha123',
  },
  establishments: [
    {
      id: 'est-vida',
      ownerId: 'usr-ana',
      name: 'Clínica Vida',
      serviceType: 'Clínica médica',
      address: 'Rua das Flores, 42 — Centro',
    },
    {
      id: 'est-beatriz',
      ownerId: 'usr-bia',
      name: 'Consultório Beatriz',
      serviceType: 'Clínica médica',
      address: 'Rua do Sol, 18 — Jardim',
    },
  ],
  queues: [
    {
      id: 'q-atendimento-geral',
      code: 'VDA42K',
      establishmentId: 'est-vida',
      name: 'Atendimento geral',
      serviceType: 'Clínica médica',
      status: 'aberta',
      averageMinutes: 15,
      servedCount: 8,
      closedAt: null,
      updatedAt: minutesAgo(5),
    },
    {
      id: 'q-consulta-medica',
      code: 'CM7K9P',
      establishmentId: 'est-vida',
      name: 'Consulta médica',
      serviceType: 'Consulta médica',
      status: 'aberta',
      averageMinutes: 18,
      servedCount: 8,
      closedAt: null,
      updatedAt: minutesAgo(2),
    },
    {
      id: 'q-exames',
      code: 'EXA3MS',
      establishmentId: 'est-vida',
      name: 'Exames',
      serviceType: 'Laboratório',
      status: 'encerrada',
      averageMinutes: 20,
      servedCount: 14,
      closedAt: minutesAgo(1_440),
      updatedAt: minutesAgo(1_440),
    },
    {
      id: 'q-triagem-beatriz',
      code: 'TRB5XZ',
      establishmentId: 'est-beatriz',
      name: 'Triagem',
      serviceType: 'Clínica médica',
      status: 'aberta',
      averageMinutes: 10,
      servedCount: 2,
      closedAt: null,
      updatedAt: minutesAgo(3),
    },
    {
      id: 'q-retornos-beatriz',
      code: 'RTN8QW',
      establishmentId: 'est-beatriz',
      name: 'Retornos',
      serviceType: 'Clínica médica',
      status: 'encerrada',
      averageMinutes: 12,
      servedCount: 5,
      closedAt: minutesAgo(1_440),
      updatedAt: minutesAgo(1_440),
    },
  ],
  tickets: [
    ...seedTickets('q-atendimento-geral', 9, 12),
    ...seedTickets('q-consulta-medica', 9, 3),
    {
      id: 'q-consulta-medica-12',
      queueId: 'q-consulta-medica',
      clientId: 'usr-paulo',
      code: 'A12',
      clientName: 'Paulo Douglas',
      status: 'aguardando',
      createdAt: minutesAgo(2),
    },
    {
      id: 'q-exames-7',
      queueId: 'q-exames',
      clientId: 'usr-paulo',
      code: 'B07',
      clientName: 'Paulo Douglas',
      status: 'atendido',
      createdAt: minutesAgo(1_500),
    },
  ],
  currentUserId: null,
};

function currentUser(): User {
  const user = state.users.find((item) => item.id === state.currentUserId);
  if (!user) {
    throw new ApiError('Sua sessão expirou. Entre novamente.', 401);
  }
  return user;
}

export async function mockLogin(input: LoginInput): Promise<Session> {
  await delay();
  const email = normalizeEmail(input.email);
  const matchedEmail = Object.entries(state.passwords).find(([storedEmail, password]) => {
    return storedEmail === email && password === input.password;
  })?.[0];

  if (!matchedEmail) {
    throw new ApiError('E-mail ou senha incorretos.', 401);
  }

  const user = state.users.find((item) => item.email === matchedEmail);
  if (!user) {
    throw new ApiError('E-mail ou senha incorretos.', 401);
  }

  state.currentUserId = user.id;
  return { token: `mock-token-${user.id}`, user: copy(user) };
}

export async function mockRegister(input: RegisterInput): Promise<Session> {
  await delay();
  const email = normalizeEmail(input.email);
  if (state.users.some((item) => item.email === email)) {
    throw new ApiError('Já existe uma conta com este e-mail. Entre ou use outro e-mail.', 409);
  }

  const user: User = {
    id: `usr-${Date.now().toString(36)}`,
    name: input.name.trim(),
    email,
    role: input.role,
  };
  state.users.push(user);
  state.passwords[email] = input.password;
  state.currentUserId = user.id;

  return { token: `mock-token-${user.id}`, user: copy(user) };
}

export async function mockLogout(): Promise<void> {
  await delay(200);
  state.currentUserId = null;
}

export async function mockGetProfile(): Promise<UserProfile> {
  await delay();
  const user = currentUser();
  const establishment = state.establishments.find((item) => item.ownerId === user.id) ?? null;
  return { user: copy(user), establishment: establishment ? copy(establishment) : null };
}

export async function mockUpdateProfile(input: UpdateProfileInput): Promise<User> {
  await delay();
  const user = currentUser();
  const email = normalizeEmail(input.email);

  if (state.users.some((item) => item.email === email && item.id !== user.id)) {
    throw new ApiError('Já existe uma conta com este e-mail. Use outro e-mail.', 409);
  }

  if (email !== user.email) {
    const password = state.passwords[user.email];
    delete state.passwords[user.email];
    if (password) {
      state.passwords[email] = password;
    }
  }

  user.name = input.name.trim();
  user.email = email;
  return copy(user);
}

export async function mockGetEstablishment(ownerId: string): Promise<Establishment | null> {
  await delay();
  const establishment = state.establishments.find((item) => item.ownerId === ownerId) ?? null;
  return establishment ? copy(establishment) : null;
}

export async function mockCreateEstablishment(input: CreateEstablishmentInput): Promise<Establishment> {
  await delay();
  const existing = state.establishments.find((item) => item.ownerId === input.ownerId);
  const establishment: Establishment = {
    id: existing?.id ?? `est-${Date.now().toString(36)}`,
    ownerId: input.ownerId,
    name: input.name.trim(),
    serviceType: input.serviceType.trim(),
    address: input.address.trim(),
  };

  if (existing) {
    state.establishments = state.establishments.map((item) => (item.id === existing.id ? establishment : item));
  } else {
    state.establishments.push(establishment);
  }
  return copy(establishment);
}

export async function mockUpdateEstablishment(
  establishmentId: string,
  input: UpdateEstablishmentInput,
): Promise<Establishment> {
  await delay();
  const establishment = state.establishments.find((item) => item.id === establishmentId);
  if (!establishment) {
    throw new ApiError('Não encontramos o estabelecimento. Tente novamente.', 404);
  }

  establishment.name = input.name.trim();
  establishment.serviceType = input.serviceType.trim();
  establishment.address = input.address.trim();
  return copy(establishment);
}

function isOngoing(ticket: MockTicket): boolean {
  return ticket.status === 'aguardando' || ticket.status === 'em_atendimento';
}

function ongoingTicket(clientId: string | null, queueId: string): MockTicket | undefined {
  return state.tickets.find(
    (item) =>
      clientId !== null && item.clientId === clientId && item.queueId === queueId && isOngoing(item),
  );
}

function waitingTickets(queueId: string): MockTicket[] {
  return state.tickets.filter((item) => item.queueId === queueId && item.status === 'aguardando');
}

function servingTicket(queueId: string): MockTicket | undefined {
  return state.tickets.find(
    (item) => item.queueId === queueId && item.status === 'em_atendimento',
  );
}

function ticketNumber(code: string): number {
  return Number(code.replace(/\D/g, ''));
}

function isOwner(queue: MockQueue): boolean {
  const establishment = state.establishments.find((item) => item.id === queue.establishmentId);
  return state.currentUserId !== null && establishment?.ownerId === state.currentUserId;
}

function hasEverJoined(queue: MockQueue): boolean {
  return state.tickets.some(
    (item) => item.queueId === queue.id && item.clientId === state.currentUserId,
  );
}

function newQueueCode(): string {
  let code: string;
  do {
    code = Array.from(
      { length: QUEUE_CODE_LENGTH },
      () => QUEUE_CODE_ALPHABET[Math.floor(Math.random() * QUEUE_CODE_ALPHABET.length)],
    ).join('');
  } while (state.queues.some((item) => item.code === code));
  return code;
}

function toQueue(queue: MockQueue, ticket?: MockTicket): Queue {
  const waiting = waitingTickets(queue.id);
  let peopleAhead: number | null = null;
  let position: number | null = null;
  let status = queue.status;

  switch (ticket?.status) {
    case 'aguardando':
      peopleAhead = waiting.indexOf(ticket);
      position = peopleAhead + 1;
      break;
    case 'em_atendimento':
      peopleAhead = 0;
      position = 0;
      break;
    case 'atendido':
      status = 'encerrada';
      break;
    case 'cancelado':
      status = 'cancelada';
      break;
  }

  const { code, ...rest } = queue;
  return {
    ...rest,
    // Como na API, o código só vai para o dono da fila.
    ...(isOwner(queue) ? { code } : {}),
    establishmentName:
      state.establishments.find((item) => item.id === queue.establishmentId)?.name ?? '',
    status,
    waitingCount: waiting.length,
    ticket: ticket?.code ?? null,
    position,
    peopleAhead,
    estimatedMinutes: peopleAhead === null ? null : peopleAhead * queue.averageMinutes,
  };
}

function findQueue(queueId: string): MockQueue {
  const queue = state.queues.find((item) => item.id === queueId);
  if (!queue) {
    throw new ApiError('Não encontramos a fila.', 404);
  }
  return queue;
}

function findOwnedQueue(queueId: string): MockQueue {
  const user = currentUser();
  const queue = findQueue(queueId);
  const establishment = state.establishments.find((item) => item.id === queue.establishmentId);
  if (establishment?.ownerId !== user.id) {
    throw new ApiError('Você não tem permissão para realizar esta ação.', 403);
  }
  return queue;
}

function requireOpen(queue: MockQueue): void {
  if (queue.status !== 'aberta') {
    throw new ApiError('Esta fila já foi encerrada.', 409);
  }
}

function byMostRecent(first: MockQueue, second: MockQueue): number {
  return second.updatedAt.localeCompare(first.updatedAt);
}

export async function mockListClientQueues(userId: string): Promise<ClientQueues> {
  await delay();
  const queues: ClientQueue[] = [...state.queues].sort(byMostRecent).flatMap((queue) => {
    // Como na API, o cliente vê apenas a senha mais recente de cada fila.
    const ticket = state.tickets
      .filter((item) => item.queueId === queue.id && item.clientId === userId)
      .pop();
    return ticket ? [{ ...toQueue(queue, ticket), clientId: userId }] : [];
  });
  const active =
    queues
      .filter((item) => item.position !== null)
      .sort((first, second) => (first.position ?? 0) - (second.position ?? 0))[0] ?? null;
  return { active, others: queues.filter((item) => item !== active) };
}

export async function mockJoinQueue(typedCode: string): Promise<Queue> {
  await delay();
  const user = currentUser();
  const code = normalizeQueueCode(typedCode);
  const queue = isValidQueueCode(code)
    ? state.queues.find((item) => item.code === code)
    : undefined;
  if (!queue) {
    throw new ApiError('Não encontramos uma fila com este código. Confira e tente de novo.', 404);
  }
  const queueId = queue.id;
  requireOpen(queue);
  if (ongoingTicket(user.id, queueId)) {
    throw new ApiError('Você já está nesta fila.', 409);
  }

  const number =
    Math.max(
      queue.servedCount,
      ...state.tickets
        .filter((item) => item.queueId === queueId)
        .map((item) => ticketNumber(item.code)),
    ) + 1;
  const now = minutesAgo(0);
  const ticket: MockTicket = {
    id: `${queueId}-${number}`,
    queueId,
    clientId: user.id,
    code: ticketCode(number),
    clientName: user.name,
    status: 'aguardando',
    createdAt: now,
  };
  state.tickets.push(ticket);
  queue.updatedAt = now;
  return toQueue(queue, ticket);
}

export async function mockLeaveQueue(queueId: string): Promise<void> {
  await delay();
  const ticket = ongoingTicket(currentUser().id, queueId);
  if (!ticket) {
    throw new ApiError('Você não está nesta fila.', 404);
  }
  ticket.status = 'cancelado';
  findQueue(queueId).updatedAt = minutesAgo(0);
}

export async function mockListQueuesForOwner(ownerId: string): Promise<Queue[]> {
  await delay();
  const establishmentIds = state.establishments
    .filter((item) => item.ownerId === ownerId)
    .map((item) => item.id);
  return state.queues
    .filter((item) => establishmentIds.includes(item.establishmentId))
    .sort(byMostRecent)
    .map((queue) => toQueue(queue));
}

export async function mockGetQueue(queueId: string): Promise<Queue> {
  await delay();
  const queue = findQueue(queueId);
  // Como na API, só o dono e quem já entrou na fila a enxergam.
  if (!isOwner(queue) && !hasEverJoined(queue)) {
    throw new ApiError('Não encontramos a fila.', 404);
  }
  return toQueue(queue, ongoingTicket(state.currentUserId, queueId));
}

export async function mockCreateQueue(input: CreateQueueInput): Promise<Queue> {
  await delay();
  const user = currentUser();
  const establishment = state.establishments.find((item) => item.ownerId === user.id);
  if (!establishment) {
    throw new ApiError('Cadastre seu estabelecimento antes de criar uma fila.', 409);
  }
  const queue: MockQueue = {
    id: `q-${Date.now().toString(36)}`,
    code: newQueueCode(),
    establishmentId: establishment.id,
    name: input.name.trim(),
    serviceType: input.serviceType.trim(),
    status: 'aberta',
    averageMinutes: input.averageMinutes,
    servedCount: 0,
    closedAt: null,
    updatedAt: minutesAgo(0),
  };
  state.queues.push(queue);
  return toQueue(queue);
}

export async function mockListTickets(queueId: string): Promise<QueueTicket[]> {
  await delay();
  findOwnedQueue(queueId);
  return state.tickets
    .filter((item) => item.queueId === queueId && isOngoing(item))
    .map(({ id, code, clientName, status, createdAt }) => ({
      id,
      code,
      clientName,
      status,
      createdAt,
    }));
}

export async function mockCallNext(queueId: string): Promise<Queue> {
  await delay();
  const queue = findOwnedQueue(queueId);
  const current = servingTicket(queueId);
  const next = waitingTickets(queueId)[0];
  if (!current && !next) {
    throw new ApiError('Não há ninguém aguardando nesta fila.', 409);
  }
  if (current) {
    current.status = 'atendido';
    queue.servedCount += 1;
  }
  if (next) {
    next.status = 'em_atendimento';
  }
  queue.updatedAt = minutesAgo(0);
  return toQueue(queue);
}

export async function mockRegenerateCode(queueId: string): Promise<Queue> {
  await delay();
  const queue = findOwnedQueue(queueId);
  requireOpen(queue);
  queue.code = newQueueCode();
  queue.updatedAt = minutesAgo(0);
  return toQueue(queue);
}

export async function mockCloseQueue(queueId: string): Promise<Queue> {
  await delay();
  const queue = findOwnedQueue(queueId);
  requireOpen(queue);
  waitingTickets(queueId).forEach((ticket) => {
    ticket.status = 'cancelado';
  });
  queue.status = 'encerrada';
  queue.closedAt = minutesAgo(0);
  queue.updatedAt = queue.closedAt;
  return toQueue(queue);
}
