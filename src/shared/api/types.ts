export type UserRole = 'cliente' | 'responsavel';

export type QueueStatus = 'aberta' | 'encerrada' | 'cancelada';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Session {
  token: string;
  user: User;
  /** Preenchido no cadastro do responsável; ausente para cliente e sessões antigas. */
  establishment?: Establishment | null;
}

export interface Establishment {
  id: string;
  ownerId: string;
  name: string;
  serviceType: string;
  address: string;
}

export interface Queue {
  id: string;
  establishmentId: string;
  establishmentName: string;
  name: string;
  /** Código de entrada; a API só o envia para o dono da fila. */
  code?: string;
  serviceType: string;
  status: QueueStatus;
  waitingCount: number;
  averageMinutes: number;
  servedCount: number;
  ticket: string | null;
  position: number | null;
  estimatedMinutes: number | null;
  peopleAhead: number | null;
  closedAt: string | null;
  updatedAt: string;
}

/** Fila vista pelo cliente dono da senha. */
export interface ClientQueue extends Queue {
  clientId: string;
}

export type TicketStatus = 'aguardando' | 'em_atendimento' | 'atendido' | 'cancelado';

/** Senha vista pelo responsável da fila. */
export interface QueueTicket {
  id: string;
  code: string;
  clientName: string;
  status: TicketStatus;
  createdAt: string;
}

/** Fila em destaque e demais filas do cliente, prontas para o dashboard. */
export interface ClientQueues {
  active: ClientQueue | null;
  others: ClientQueue[];
}

export interface UserProfile {
  user: User;
  establishment: Establishment | null;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface CreateEstablishmentInput {
  ownerId: string;
  name: string;
  serviceType: string;
  address: string;
}

export interface UpdateProfileInput {
  name: string;
  email: string;
}

/** Dados editáveis do estabelecimento; o dono não muda. */
export type UpdateEstablishmentInput = Pick<Establishment, 'name' | 'serviceType' | 'address'>;

export type CreateQueueInput = Pick<Queue, 'name' | 'serviceType' | 'averageMinutes'>;
