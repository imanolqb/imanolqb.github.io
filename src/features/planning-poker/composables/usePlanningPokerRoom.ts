import { computed, onBeforeUnmount, ref } from 'vue';
import type {
  ParticipantRole,
  PlanningPokerParticipant,
  PlanningPokerRoom,
  PlanningPokerStats,
  PlanningPokerVote
} from '@/features/planning-poker/types';
import {
  deleteRemoteParticipant,
  getRemoteRoom,
  isPlanningPokerSupabaseEnabled,
  upsertRemoteParticipant,
  upsertRemoteRoom
} from '@/features/planning-poker/services/planningPokerSupabaseStore';

const roomStoragePrefix = 'planning-poker-room:';
const participantStorageKey = 'planning-poker-participant-id';
const roomCodeAlphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function createId() {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function createRoomCode() {
  return Array.from({ length: 5 }, () =>
    roomCodeAlphabet[Math.floor(Math.random() * roomCodeAlphabet.length)]
  ).join('');
}

function getRoomStorageKey(roomCode: string) {
  return `${roomStoragePrefix}${roomCode.toUpperCase()}`;
}

function createEmptyRoom(roomCode = createRoomCode()): PlanningPokerRoom {
  const now = Date.now();

  return {
    code: roomCode.toUpperCase(),
    story: '',
    revealed: false,
    participants: [],
    createdAt: now,
    updatedAt: now
  };
}

function readRoom(roomCode: string) {
  const storedRoom = localStorage.getItem(getRoomStorageKey(roomCode));

  if (!storedRoom) {
    return null;
  }

  try {
    return JSON.parse(storedRoom) as PlanningPokerRoom;
  } catch {
    return null;
  }
}

function getNumericVotes(participants: PlanningPokerParticipant[]) {
  return participants
    .map((participant) => participant.vote)
    .filter((vote): vote is PlanningPokerVote => Boolean(vote) && vote !== '?')
    .map(Number);
}

export function usePlanningPokerRoom() {
  const room = ref<PlanningPokerRoom | null>(null);
  const participantId = ref(sessionStorage.getItem(participantStorageKey) ?? createId());
  const isRemoteMode = isPlanningPokerSupabaseEnabled;
  const channel = isRemoteMode || typeof BroadcastChannel === 'undefined'
    ? null
    : new BroadcastChannel('planning-poker-local-room');
  let remotePollingInterval: number | null = null;

  sessionStorage.setItem(participantStorageKey, participantId.value);

  const currentParticipant = computed(() =>
    room.value?.participants.find((participant) => participant.id === participantId.value) ?? null
  );

  const isFacilitator = computed(() => currentParticipant.value?.role === 'facilitator');
  const inviteUrl = computed(() => {
    if (!room.value) {
      return '';
    }

    return `${window.location.origin}${window.location.pathname}${window.location.search}#/planning-poker/${room.value.code}`;
  });

  const stats = computed<PlanningPokerStats>(() => {
    if (!room.value || !room.value.revealed) {
      return {
        average: '-',
        highest: '-',
        lowest: '-',
        consensus: '-'
      };
    }

    const votes = getNumericVotes(room.value.participants);

    if (votes.length === 0) {
      return {
        average: '-',
        highest: '-',
        lowest: '-',
        consensus: '-'
      };
    }

    const average = votes.reduce((total, vote) => total + vote, 0) / votes.length;
    const uniqueVotes = new Set(votes);

    return {
      average: Number.isInteger(average) ? String(average) : average.toFixed(1),
      highest: String(Math.max(...votes)),
      lowest: String(Math.min(...votes)),
      consensus: uniqueVotes.size === 1 ? 'Yes' : 'No'
    };
  });

  async function refreshRemoteRoom() {
    if (!isRemoteMode || !room.value) {
      return;
    }

    const remoteRoom = await getRemoteRoom(room.value.code);

    if (remoteRoom) {
      room.value = remoteRoom;
    }
  }

  function startRemotePolling() {
    if (!isRemoteMode || remotePollingInterval) {
      return;
    }

    remotePollingInterval = window.setInterval(() => {
      refreshRemoteRoom();
    }, 1500);
  }

  async function persistRoom(nextRoom: PlanningPokerRoom) {
    const updatedRoom = {
      ...nextRoom,
      updatedAt: Date.now()
    };

    if (isRemoteMode) {
      await upsertRemoteRoom(updatedRoom);
      await Promise.all(
        updatedRoom.participants.map((participant) =>
          upsertRemoteParticipant(updatedRoom.code, participant)
        )
      );
      room.value = await getRemoteRoom(updatedRoom.code) ?? updatedRoom;
      startRemotePolling();
      return;
    }

    room.value = updatedRoom;
    localStorage.setItem(getRoomStorageKey(updatedRoom.code), JSON.stringify(updatedRoom));
    channel?.postMessage({
      type: 'room-updated',
      roomCode: updatedRoom.code
    });
  }

  async function updateCurrentRoom(updater: (currentRoom: PlanningPokerRoom) => PlanningPokerRoom) {
    if (!room.value) {
      return;
    }

    await persistRoom(updater(room.value));
  }

  async function joinRoom(roomCode: string, participantName: string, role?: ParticipantRole) {
    const normalizedRoomCode = roomCode.trim().toUpperCase();
    const existingRoom = isRemoteMode
      ? await getRemoteRoom(normalizedRoomCode)
      : readRoom(normalizedRoomCode);

    if (isRemoteMode && !existingRoom && role !== 'facilitator') {
      throw new Error(`Room ${normalizedRoomCode} does not exist yet.`);
    }

    const targetRoom = existingRoom ?? createEmptyRoom(normalizedRoomCode);
    const hasParticipants = targetRoom.participants.length > 0;
    const participantRole = role ?? (hasParticipants ? 'participant' : 'facilitator');
    const existingParticipant = targetRoom.participants.find(
      (participant) => participant.id === participantId.value
    );

    const participants = existingParticipant
      ? targetRoom.participants.map((participant) =>
          participant.id === participantId.value
            ? { ...participant, name: participantName.trim(), role: participant.role }
            : participant
        )
      : [
          ...targetRoom.participants,
          {
            id: participantId.value,
            name: participantName.trim(),
            role: participantRole,
            vote: null,
            joinedAt: Date.now()
          }
        ];

    await persistRoom({
      ...targetRoom,
      participants
    });
  }

  async function createRoom(participantName: string) {
    let roomCode = createRoomCode();

    while (isRemoteMode && await getRemoteRoom(roomCode)) {
      roomCode = createRoomCode();
    }

    await joinRoom(roomCode, participantName, 'facilitator');
  }

  async function loadRoom(roomCode: string) {
    const normalizedRoomCode = roomCode.trim().toUpperCase();
    room.value = isRemoteMode
      ? await getRemoteRoom(normalizedRoomCode) ?? createEmptyRoom(normalizedRoomCode)
      : readRoom(normalizedRoomCode) ?? createEmptyRoom(normalizedRoomCode);
    startRemotePolling();
  }

  async function leaveRoom() {
    if (isRemoteMode && room.value) {
      const roomCode = room.value.code;
      await deleteRemoteParticipant(roomCode, participantId.value);
      room.value = null;
      return;
    }

    await updateCurrentRoom((currentRoom) => ({
      ...currentRoom,
      participants: currentRoom.participants.filter(
        (participant) => participant.id !== participantId.value
      )
    }));
    room.value = null;
  }

  async function setStory(story: string) {
    await updateCurrentRoom((currentRoom) => ({
      ...currentRoom,
      story,
      revealed: false,
      participants: currentRoom.participants.map((participant) => ({
        ...participant,
        vote: null
      }))
    }));
  }

  async function castVote(vote: PlanningPokerVote) {
    await updateCurrentRoom((currentRoom) => ({
      ...currentRoom,
      participants: currentRoom.participants.map((participant) =>
        participant.id === participantId.value ? { ...participant, vote } : participant
      )
    }));
  }

  async function revealVotes() {
    await updateCurrentRoom((currentRoom) => ({
      ...currentRoom,
      revealed: true
    }));
  }

  async function resetVotes() {
    await updateCurrentRoom((currentRoom) => ({
      ...currentRoom,
      revealed: false,
      participants: currentRoom.participants.map((participant) => ({
        ...participant,
        vote: null
      }))
    }));
  }

  async function copyInviteLink() {
    if (!inviteUrl.value) {
      return;
    }

    await navigator.clipboard.writeText(inviteUrl.value);
  }

  channel?.addEventListener('message', (event: MessageEvent<{ type: string; roomCode: string }>) => {
    if (event.data.type !== 'room-updated' || !room.value) {
      return;
    }

    if (event.data.roomCode !== room.value.code) {
      return;
    }

    room.value = readRoom(room.value.code);
  });

  onBeforeUnmount(() => {
    channel?.close();
    if (remotePollingInterval) {
      window.clearInterval(remotePollingInterval);
    }
  });

  return {
    room,
    isRemoteMode,
    currentParticipant,
    isFacilitator,
    inviteUrl,
    stats,
    createRoom,
    joinRoom,
    loadRoom,
    leaveRoom,
    setStory,
    castVote,
    revealVotes,
    resetVotes,
    copyInviteLink
  };
}
