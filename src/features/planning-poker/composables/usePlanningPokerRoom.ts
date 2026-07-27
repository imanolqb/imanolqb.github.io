import { computed, onBeforeUnmount, ref } from 'vue';
import type {
  ParticipantRole,
  PlanningPokerParticipant,
  PlanningPokerRoom,
  PlanningPokerStats,
  PlanningPokerVote
} from '@/features/planning-poker/types';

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
  const participantId = ref(localStorage.getItem(participantStorageKey) ?? createId());
  const channel = typeof BroadcastChannel === 'undefined'
    ? null
    : new BroadcastChannel('planning-poker-local-room');

  localStorage.setItem(participantStorageKey, participantId.value);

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

  function persistRoom(nextRoom: PlanningPokerRoom) {
    const updatedRoom = {
      ...nextRoom,
      updatedAt: Date.now()
    };

    room.value = updatedRoom;
    localStorage.setItem(getRoomStorageKey(updatedRoom.code), JSON.stringify(updatedRoom));
    channel?.postMessage({
      type: 'room-updated',
      roomCode: updatedRoom.code
    });
  }

  function updateCurrentRoom(updater: (currentRoom: PlanningPokerRoom) => PlanningPokerRoom) {
    if (!room.value) {
      return;
    }

    persistRoom(updater(room.value));
  }

  function joinRoom(roomCode: string, participantName: string, role?: ParticipantRole) {
    const normalizedRoomCode = roomCode.trim().toUpperCase();
    const existingRoom = readRoom(normalizedRoomCode);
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

    persistRoom({
      ...targetRoom,
      participants
    });
  }

  function createRoom(participantName: string) {
    joinRoom(createRoomCode(), participantName, 'facilitator');
  }

  function loadRoom(roomCode: string) {
    room.value = readRoom(roomCode.trim().toUpperCase()) ?? createEmptyRoom(roomCode);
  }

  function leaveRoom() {
    updateCurrentRoom((currentRoom) => ({
      ...currentRoom,
      participants: currentRoom.participants.filter(
        (participant) => participant.id !== participantId.value
      )
    }));
    room.value = null;
  }

  function setStory(story: string) {
    updateCurrentRoom((currentRoom) => ({
      ...currentRoom,
      story,
      revealed: false,
      participants: currentRoom.participants.map((participant) => ({
        ...participant,
        vote: null
      }))
    }));
  }

  function castVote(vote: PlanningPokerVote) {
    updateCurrentRoom((currentRoom) => ({
      ...currentRoom,
      participants: currentRoom.participants.map((participant) =>
        participant.id === participantId.value ? { ...participant, vote } : participant
      )
    }));
  }

  function revealVotes() {
    updateCurrentRoom((currentRoom) => ({
      ...currentRoom,
      revealed: true
    }));
  }

  function resetVotes() {
    updateCurrentRoom((currentRoom) => ({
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
  });

  return {
    room,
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
