import type {
  ParticipantRole,
  PlanningPokerParticipant,
  PlanningPokerRoom,
  PlanningPokerVote
} from '@/features/planning-poker/types';

interface RoomRow {
  code: string;
  story: string | null;
  revealed: boolean;
  created_at: string;
  updated_at: string;
}

interface ParticipantRow {
  room_code: string;
  participant_id: string;
  name: string;
  role: ParticipantRole;
  vote: PlanningPokerVote | null;
  joined_at: string;
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '');
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isPlanningPokerSupabaseEnabled = Boolean(supabaseUrl && supabaseAnonKey);

export class SupabaseRequestError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly details: string
  ) {
    super(message);
    this.name = 'SupabaseRequestError';
  }
}

function getHeaders(extraHeaders?: HeadersInit): HeadersInit {
  return {
    apikey: supabaseAnonKey ?? '',
    Authorization: `Bearer ${supabaseAnonKey ?? ''}`,
    'Content-Type': 'application/json',
    ...extraHeaders
  };
}

async function request<T>(path: string, options: RequestInit = {}) {
  if (!supabaseUrl) {
    throw new Error('Supabase URL is not configured');
  }

  const response = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
    ...options,
    headers: getHeaders(options.headers)
  });

  if (!response.ok) {
    const details = await response.text();
    throw new SupabaseRequestError(
      `Supabase request failed with status ${response.status}`,
      response.status,
      details
    );
  }

  if (response.status === 204) {
    return null as T;
  }

  const body = await response.text();

  if (!body) {
    return null as T;
  }

  return JSON.parse(body) as T;
}

function toRoom(roomRow: RoomRow, participantRows: ParticipantRow[]): PlanningPokerRoom {
  return {
    code: roomRow.code,
    story: roomRow.story ?? '',
    revealed: roomRow.revealed,
    participants: participantRows.map((participantRow) => ({
      id: participantRow.participant_id,
      name: participantRow.name,
      role: participantRow.role,
      vote: participantRow.vote,
      joinedAt: Date.parse(participantRow.joined_at)
    })),
    createdAt: Date.parse(roomRow.created_at),
    updatedAt: Date.parse(roomRow.updated_at)
  };
}

export async function getRemoteRoom(roomCode: string) {
  const normalizedRoomCode = roomCode.toUpperCase();
  const rooms = await request<RoomRow[]>(
    `planning_poker_rooms?code=eq.${encodeURIComponent(normalizedRoomCode)}&select=*`
  );

  const roomRow = rooms[0];

  if (!roomRow) {
    return null;
  }

  const participants = await request<ParticipantRow[]>(
    `planning_poker_participants?room_code=eq.${encodeURIComponent(normalizedRoomCode)}&select=*&order=joined_at.asc`
  );

  return toRoom(roomRow, participants);
}

export async function upsertRemoteRoom(room: Pick<PlanningPokerRoom, 'code' | 'story' | 'revealed'>) {
  await request<RoomRow[]>('planning_poker_rooms?on_conflict=code', {
    method: 'POST',
    headers: {
      Prefer: 'resolution=merge-duplicates'
    },
    body: JSON.stringify({
      code: room.code,
      story: room.story,
      revealed: room.revealed
    })
  });
}

export async function upsertRemoteParticipant(
  roomCode: string,
  participant: PlanningPokerParticipant
) {
  await request<ParticipantRow[]>('planning_poker_participants?on_conflict=room_code,participant_id', {
    method: 'POST',
    headers: {
      Prefer: 'resolution=merge-duplicates'
    },
    body: JSON.stringify({
      room_code: roomCode,
      participant_id: participant.id,
      name: participant.name,
      role: participant.role,
      vote: participant.vote
    })
  });
}

export async function deleteRemoteParticipant(roomCode: string, participantId: string) {
  await request<null>(
    `planning_poker_participants?room_code=eq.${encodeURIComponent(roomCode)}&participant_id=eq.${encodeURIComponent(participantId)}`,
    {
      method: 'DELETE'
    }
  );
}
