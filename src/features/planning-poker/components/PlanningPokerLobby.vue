<template>
  <section class="poker-lobby" aria-labelledby="planning-poker-title">
    <div class="lobby-panel">
      <p class="eyebrow">Planning Poker</p>
      <h1 id="planning-poker-title">Estimate with your team</h1>
      <p
        class="mode-banner"
        :class="`mode-banner--${storageMode}`"
      >
        {{ storageMode === 'remote' ? 'Online mode: teammates can join from other devices.' : 'Local mode: rooms only work in this browser.' }}
      </p>
      <p v-if="errorMessage" class="error-banner" role="alert">
        {{ errorMessage }}
      </p>

      <form class="lobby-form" @submit.prevent="joinExistingRoom">
        <label for="participant-name">Your name</label>
        <input
          id="participant-name"
          v-model="participantName"
          class="poker-input"
          type="text"
          autocomplete="name"
          required
        >

        <label for="room-code">Room code</label>
        <input
          id="room-code"
          v-model="roomCode"
          class="poker-input room-code-input"
          type="text"
          maxlength="5"
          autocomplete="off"
          required
        >

        <div class="lobby-actions">
          <button class="primary-action" type="submit">
            Join room
          </button>
          <button class="secondary-action" type="button" @click="createNewRoom">
            Create room
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{
  initialRoomCode?: string;
  storageMode: 'local' | 'remote';
  errorMessage?: string;
}>();

const emit = defineEmits<{
  create: [participantName: string];
  join: [roomCode: string, participantName: string];
}>();

const participantName = ref('');
const roomCode = ref(props.initialRoomCode ?? '');

watch(
  () => props.initialRoomCode,
  (nextRoomCode) => {
    roomCode.value = nextRoomCode ?? '';
  }
);

function createNewRoom() {
  if (!participantName.value.trim()) {
    return;
  }

  emit('create', participantName.value.trim());
}

function joinExistingRoom() {
  if (!participantName.value.trim() || !roomCode.value.trim()) {
    return;
  }

  emit('join', roomCode.value.trim().toUpperCase(), participantName.value.trim());
}
</script>

<style scoped>
.poker-lobby {
  display: grid;
  min-height: 100vh;
  place-items: center;
  padding: 24px;
  background:
    linear-gradient(135deg, rgba(154, 194, 201, 0.86), rgba(74, 80, 67, 0.88)),
    var(--md-sys-color-background);
}

.lobby-panel {
  width: min(100%, 520px);
  padding: 32px;
  color: var(--md-sys-color-on-surface);
  background: rgba(238, 244, 242, 0.94);
  border: 1px solid rgba(255, 255, 255, 0.42);
  border-radius: var(--md-sys-shape-corner-extra-large);
  box-shadow: var(--md-sys-elevation-5);
}

.eyebrow {
  margin-bottom: 8px;
  color: var(--md-sys-color-primary);
  font-size: var(--fs-7);
  font-weight: var(--fw-600);
  text-transform: uppercase;
}

h1 {
  margin-bottom: 16px;
  color: var(--md-sys-color-on-surface);
  font-size: clamp(2rem, 6vw, 3.2rem);
  font-weight: var(--fw-600);
  line-height: 1;
}

.mode-banner {
  margin-bottom: 24px;
  padding: 12px 14px;
  color: var(--md-sys-color-on-surface);
  background: var(--md-sys-color-blue-container);
  border-radius: var(--md-sys-shape-corner-medium);
  font-size: var(--fs-7);
  font-weight: var(--fw-500);
}

.mode-banner--local {
  background: var(--md-sys-color-tertiary-container);
}

.error-banner {
  margin-bottom: 16px;
  padding: 12px 14px;
  color: var(--md-sys-color-on-error);
  background: var(--md-sys-color-error);
  border-radius: var(--md-sys-shape-corner-medium);
  font-size: var(--fs-7);
  font-weight: var(--fw-600);
}

.lobby-form {
  display: grid;
  gap: 12px;
}

label {
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--fs-7);
  font-weight: var(--fw-600);
}

.poker-input {
  min-height: 48px;
  padding: 12px 16px;
  color: var(--md-sys-color-on-surface);
  background: var(--md-sys-color-surface-container-lowest);
  border: 1px solid var(--md-sys-color-outline);
  border-radius: var(--md-sys-shape-corner-medium);
}

.room-code-input {
  text-transform: uppercase;
}

.lobby-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
}

.primary-action,
.secondary-action {
  min-height: 44px;
  padding: 0 18px;
  border-radius: var(--md-sys-shape-corner-full);
  font-weight: var(--fw-600);
}

.primary-action {
  color: var(--md-sys-color-on-primary);
  background: var(--md-sys-color-primary);
}

.secondary-action {
  color: var(--md-sys-color-on-blue-container);
  background: var(--md-sys-color-blue-container);
}
</style>
