<template>
  <PlanningPokerRoom
    v-if="room && currentParticipant"
    :room="room"
    :current-participant="currentParticipant"
    :is-facilitator="isFacilitator"
    :storage-mode="isRemoteMode ? 'remote' : 'local'"
    :stats="stats"
    @story="setStory"
    @vote="castVote"
    @reveal="revealVotes"
    @reset="resetVotes"
    @copy="copyInviteLink"
    @leave="handleLeaveRoom"
  />

  <PlanningPokerLobby
    v-else
    :initial-room-code="routeRoomCode"
    :storage-mode="isRemoteMode ? 'remote' : 'local'"
    :error-message="errorMessage"
    @create="handleCreateRoom"
    @join="handleJoinRoom"
  />
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import PlanningPokerLobby from '@/features/planning-poker/components/PlanningPokerLobby.vue';
import PlanningPokerRoom from '@/features/planning-poker/components/PlanningPokerRoom.vue';
import { usePlanningPokerRoom } from '@/features/planning-poker/composables/usePlanningPokerRoom';

defineOptions({
  name: 'PlanningPokerView'
});

const route = useRoute();
const router = useRouter();
const {
  room,
  isRemoteMode,
  currentParticipant,
  isFacilitator,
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
} = usePlanningPokerRoom();
const errorMessage = ref('');

function getErrorMessage(error: unknown, fallback: string) {
  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}

const routeRoomCode = computed(() => {
  const roomCode = route.params.roomCode;
  return typeof roomCode === 'string' ? roomCode.toUpperCase() : '';
});

watch(
  routeRoomCode,
  (roomCode) => {
    if (!roomCode) {
      return;
    }

    if (room.value?.code !== roomCode) {
      loadRoom(roomCode);
    }
  },
  { immediate: true }
);

async function handleCreateRoom(participantName: string) {
  errorMessage.value = '';

  try {
    await createRoom(participantName);

    if (room.value) {
      await router.replace({
        name: 'planning-poker-room',
        params: {
          roomCode: room.value.code
        }
      });
    }
  } catch (error) {
    errorMessage.value = getErrorMessage(
      error,
      'Could not create the room. Check the Supabase setup.'
    );
  }
}

async function handleJoinRoom(roomCode: string, participantName: string) {
  errorMessage.value = '';

  try {
    await joinRoom(roomCode, participantName);

    await router.replace({
      name: 'planning-poker-room',
      params: {
        roomCode: roomCode.toUpperCase()
      }
    });
  } catch (error) {
    errorMessage.value = getErrorMessage(
      error,
      'Could not join the room. Check the room code and Supabase setup.'
    );
  }
}

async function handleLeaveRoom() {
  leaveRoom();
  await router.replace({ name: 'planning-poker' });
}
</script>
