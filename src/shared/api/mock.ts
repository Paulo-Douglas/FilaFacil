import { ApiError } from './client';
import type {
  ClientQueue,
  ClientQueues,
  CreateEstablishmentInput,
  Establishment,
  LoginInput,
  Queue,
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

interface MockState {
  users: User[];
  passwords: Record<string, string>;
  establishments: Establishment[];
  queues: Queue[];
  clientQueues: ClientQueue[];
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
      establishmentId: 'est-vida',
      name: 'Atendimento geral',
      serviceType: 'Clínica médica',
      status: 'aberta',
      waitingCount: 12,
      averageMinutes: 15,
      servedCount: 8,
      ticket: null,
      position: null,
      estimatedMinutes: null,
      peopleAhead: null,
      closedAt: null,
      updatedAt: minutesAgo(5),
    },
    {
      id: 'q-consulta-medica',
      establishmentId: 'est-vida',
      name: 'Consulta médica',
      serviceType: 'Consulta médica',
      status: 'aberta',
      waitingCount: 4,
      averageMinutes: 18,
      servedCount: 8,
      ticket: null,
      position: null,
      estimatedMinutes: null,
      peopleAhead: null,
      closedAt: null,
      updatedAt: minutesAgo(2),
    },
    {
      id: 'q-exames',
      establishmentId: 'est-vida',
      name: 'Exames',
      serviceType: 'Laboratório',
      status: 'encerrada',
      waitingCount: 0,
      averageMinutes: 20,
      servedCount: 14,
      ticket: null,
      position: null,
      estimatedMinutes: null,
      peopleAhead: null,
      closedAt: minutesAgo(1_440),
      updatedAt: minutesAgo(1_440),
    },
    {
      id: 'q-triagem-beatriz',
      establishmentId: 'est-beatriz',
      name: 'Triagem',
      serviceType: 'Clínica médica',
      status: 'aberta',
      waitingCount: 0,
      averageMinutes: 10,
      servedCount: 2,
      ticket: null,
      position: null,
      estimatedMinutes: null,
      peopleAhead: null,
      closedAt: null,
      updatedAt: minutesAgo(3),
    },
    {
      id: 'q-retornos-beatriz',
      establishmentId: 'est-beatriz',
      name: 'Retornos',
      serviceType: 'Clínica médica',
      status: 'encerrada',
      waitingCount: 0,
      averageMinutes: 12,
      servedCount: 5,
      ticket: null,
      position: null,
      estimatedMinutes: null,
      peopleAhead: null,
      closedAt: minutesAgo(1_440),
      updatedAt: minutesAgo(1_440),
    },
  ],
  clientQueues: [
    {
      id: 'q-consulta-medica',
      clientId: 'usr-paulo',
      establishmentId: 'est-vida',
      establishmentName: 'Clínica Vida',
      name: 'Consulta médica',
      serviceType: 'Consulta médica',
      status: 'aberta',
      waitingCount: 4,
      averageMinutes: 18,
      servedCount: 8,
      ticket: 'A12',
      position: 4,
      estimatedMinutes: 54,
      peopleAhead: 3,
      closedAt: null,
      updatedAt: minutesAgo(2),
    },
    {
      id: 'q-exames',
      clientId: 'usr-paulo',
      establishmentId: 'est-vida',
      establishmentName: 'Clínica Vida',
      name: 'Exames',
      serviceType: 'Laboratório',
      status: 'encerrada',
      waitingCount: 0,
      averageMinutes: 20,
      servedCount: 14,
      ticket: 'B07',
      position: null,
      estimatedMinutes: null,
      peopleAhead: null,
      closedAt: minutesAgo(1_440),
      updatedAt: minutesAgo(1_440),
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

function ongoingTicket(clientId: string | null, queueId: string): ClientQueue | undefined {
  return state.clientQueues.find(
    (item) => item.clientId === clientId && item.id === queueId && item.position !== null,
  );
}

function ticketNumber(ticket: string | null): number {
  return Number(ticket?.replace(/\D/g, '') ?? 0);
}

export async function mockListQueues(): Promise<Queue[]> {
  await delay();
  const queues = [...state.queues].sort((first, second) =>
    second.updatedAt.localeCompare(first.updatedAt),
  );
  return copy(
    queues.map((queue) => {
      const mine = ongoingTicket(state.currentUserId, queue.id);
      return mine
        ? {
            ...queue,
            ticket: mine.ticket,
            position: mine.position,
            estimatedMinutes: mine.estimatedMinutes,
            peopleAhead: mine.peopleAhead,
          }
        : queue;
    }),
  );
}

export async function mockListClientQueues(userId: string): Promise<ClientQueues> {
  await delay();
  const queues = copy(state.clientQueues.filter((item) => item.clientId === userId));
  const active =
    queues
      .filter((item) => item.position !== null)
      .sort((first, second) => (first.position ?? 0) - (second.position ?? 0))[0] ?? null;
  return { active, others: queues.filter((item) => item !== active) };
}

export async function mockJoinQueue(queueId: string): Promise<Queue> {
  await delay();
  const user = currentUser();
  const queue = state.queues.find((item) => item.id === queueId);
  if (!queue) {
    throw new ApiError('Não encontramos a fila.', 404);
  }
  if (queue.status !== 'aberta') {
    throw new ApiError('Esta fila já foi encerrada.', 409);
  }
  if (ongoingTicket(user.id, queueId)) {
    throw new ApiError('Você já está nesta fila.', 409);
  }

  const lastNumber = Math.max(
    queue.servedCount + queue.waitingCount,
    ...state.clientQueues
      .filter((item) => item.id === queueId)
      .map((item) => ticketNumber(item.ticket)),
  );
  const peopleAhead = queue.waitingCount;
  queue.waitingCount += 1;
  queue.updatedAt = minutesAgo(0);
  const entry: ClientQueue = {
    ...queue,
    clientId: user.id,
    establishmentName:
      state.establishments.find((item) => item.id === queue.establishmentId)?.name ?? '',
    ticket: `A${String(lastNumber + 1).padStart(2, '0')}`,
    position: peopleAhead + 1,
    peopleAhead,
    estimatedMinutes: peopleAhead * queue.averageMinutes,
  };
  // Como na API, o cliente vê apenas a senha mais recente de cada fila.
  state.clientQueues = [
    entry,
    ...state.clientQueues.filter((item) => item.clientId !== user.id || item.id !== queueId),
  ];
  return copy(entry);
}

export async function mockLeaveQueue(queueId: string): Promise<void> {
  await delay();
  const entry = ongoingTicket(currentUser().id, queueId);
  if (!entry) {
    throw new ApiError('Você não está nesta fila.', 404);
  }

  const now = minutesAgo(0);
  const queue = state.queues.find((item) => item.id === queueId);
  if (queue) {
    queue.updatedAt = now;
    if (entry.position !== 0) {
      queue.waitingCount = Math.max(0, queue.waitingCount - 1);
    }
  }
  entry.status = 'cancelada';
  entry.position = null;
  entry.peopleAhead = null;
  entry.estimatedMinutes = null;
  entry.updatedAt = now;
}

export async function mockListQueuesForOwner(ownerId: string): Promise<Queue[]> {
  await delay();
  const establishmentIds = state.establishments
    .filter((item) => item.ownerId === ownerId)
    .map((item) => item.id);
  return copy(state.queues.filter((item) => establishmentIds.includes(item.establishmentId)));
}
