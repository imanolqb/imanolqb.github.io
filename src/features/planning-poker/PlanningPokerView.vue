<template>
  <PlanningPokerRoom
    v-if="room && currentParticipant"
    :room="room"
    :current-participant="currentParticipant"
    :is-facilitator="isFacilitator"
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
    @create="handleCreateRoom"
    @join="handleJoinRoom"
  />
</template>

<script setup lang="ts">
import { computed, watch } from 'vue';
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
  createRoom(participantName);

  if (room.value) {
    await router.replace({
      name: 'planning-poker-room',
      params: {
        roomCode: room.value.code
      }
    });
  }
}

async function handleJoinRoom(roomCode: string, participantName: string) {
  joinRoom(roomCode, participantName);

  await router.replace({
    name: 'planning-poker-room',
    params: {
      roomCode: roomCode.toUpperCase()
    }
  });
}

async function handleLeaveRoom() {
  leaveRoom();
  await router.replace({ name: 'planning-poker' });
}
</script>
