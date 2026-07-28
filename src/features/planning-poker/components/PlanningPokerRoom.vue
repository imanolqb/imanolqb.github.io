<template>
  <section class="poker-room">
    <header class="room-header">
      <div>
        <p class="eyebrow">Room</p>
        <h1>{{ room.code }}</h1>
        <p class="mode-note">
          {{ storageMode === 'remote' ? 'Online mode' : 'Local browser mode' }}
        </p>
      </div>

      <div class="room-actions">
        <button type="button" class="icon-action" @click="copyInvite">
          <Copy :size="18" aria-hidden="true" />
          <span>Copy invite</span>
        </button>
        <button type="button" class="ghost-action" @click="$emit('leave')">
          Leave
        </button>
      </div>
    </header>

    <main class="room-grid">
      <section class="surface story-panel">
        <div class="section-heading">
          <h2>Story</h2>
          <span v-if="isFacilitator">Facilitator</span>
        </div>

        <form class="story-form" @submit.prevent="submitStory">
          <input
            v-model="draftStory"
            class="poker-input"
            type="text"
            placeholder="Task or user story"
            :readonly="!isFacilitator"
          >
          <button v-if="isFacilitator" type="submit" class="primary-action">
            Set story
          </button>
        </form>

        <div class="cards-grid" aria-label="Voting cards">
          <button
            v-for="card in planningPokerCards"
            :key="card"
            type="button"
            class="vote-card"
            :class="{ selected: currentParticipant?.vote === card }"
            :disabled="room.revealed"
            @click="$emit('vote', card)"
          >
            {{ card }}
          </button>
        </div>
      </section>

      <aside class="surface participants-panel">
        <div class="section-heading">
          <h2>Participants</h2>
          <span>{{ votedCount }}/{{ room.participants.length }} voted</span>
        </div>

        <ul class="participants-list">
          <li
            v-for="participant in room.participants"
            :key="participant.id"
            class="participant-row"
          >
            <div>
              <strong>{{ participant.name }}</strong>
              <span>{{ participant.role }}</span>
            </div>
            <b>
              {{ displayVote(participant.vote) }}
            </b>
          </li>
        </ul>
      </aside>

      <section class="surface reveal-panel">
        <div class="section-heading">
          <h2>Round</h2>
          <span>{{ room.revealed ? 'Revealed' : 'Hidden' }}</span>
        </div>

        <div class="round-actions">
          <button
            type="button"
            class="primary-action"
            :disabled="!isFacilitator || room.revealed"
            @click="$emit('reveal')"
          >
            Reveal votes
          </button>
          <button
            type="button"
            class="secondary-action"
            :disabled="!isFacilitator"
            @click="$emit('reset')"
          >
            Reset round
          </button>
        </div>

        <dl class="stats-grid">
          <div>
            <dt>Average</dt>
            <dd>{{ stats.average }}</dd>
          </div>
          <div>
            <dt>Lowest</dt>
            <dd>{{ stats.lowest }}</dd>
          </div>
          <div>
            <dt>Highest</dt>
            <dd>{{ stats.highest }}</dd>
          </div>
          <div>
            <dt>Consensus</dt>
            <dd>{{ stats.consensus }}</dd>
          </div>
        </dl>
      </section>
    </main>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { Copy } from 'lucide-vue-next';
import { planningPokerCards, type PlanningPokerParticipant, type PlanningPokerRoom, type PlanningPokerStats, type PlanningPokerVote } from '@/features/planning-poker/types';

const props = defineProps<{
  room: PlanningPokerRoom;
  currentParticipant: PlanningPokerParticipant | null;
  isFacilitator: boolean;
  storageMode: 'local' | 'remote';
  stats: PlanningPokerStats;
}>();

const emit = defineEmits<{
  story: [story: string];
  vote: [vote: PlanningPokerVote];
  reveal: [];
  reset: [];
  copy: [];
  leave: [];
}>();

const draftStory = ref(props.room.story);
const votedCount = computed(() =>
  props.room.participants.filter((participant) => Boolean(participant.vote)).length
);

watch(
  () => props.room.story,
  (story) => {
    draftStory.value = story;
  }
);

function submitStory() {
  emit('story', draftStory.value.trim());
}

function displayVote(vote: PlanningPokerVote | null) {
  if (props.room.revealed) {
    return vote ?? '-';
  }

  return vote ? 'Ready' : '-';
}

function copyInvite() {
  emit('copy');
}
</script>

<style scoped>
.poker-room {
  min-height: 100vh;
  padding: 24px;
  color: var(--md-sys-color-on-surface);
  background:
    linear-gradient(180deg, rgba(154, 194, 201, 0.95), rgba(202, 219, 218, 0.98)),
    var(--md-sys-color-background);
}

.room-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  max-width: 1180px;
  margin: 0 auto 24px;
  gap: 16px;
}

.eyebrow {
  color: var(--md-sys-color-primary);
  font-size: var(--fs-7);
  font-weight: var(--fw-600);
  text-transform: uppercase;
}

.mode-note {
  margin-top: 8px;
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--fs-7);
  font-weight: var(--fw-600);
}

h1,
h2 {
  color: var(--md-sys-color-on-surface);
  font-weight: var(--fw-600);
}

h1 {
  font-size: clamp(2.4rem, 8vw, 5rem);
  line-height: 0.95;
}

h2 {
  font-size: var(--fs-2);
}

.room-actions,
.round-actions,
.story-form {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.room-grid {
  display: grid;
  max-width: 1180px;
  margin: 0 auto;
  gap: 20px;
}

.surface {
  padding: 24px;
  background: rgba(238, 244, 242, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.48);
  border-radius: var(--md-sys-shape-corner-extra-large);
  box-shadow: var(--md-sys-elevation-2);
}

.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.section-heading span {
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--fs-7);
  font-weight: var(--fw-600);
}

.story-form {
  margin-bottom: 24px;
}

.poker-input {
  flex: 1 1 240px;
  min-height: 48px;
  padding: 12px 16px;
  color: var(--md-sys-color-on-surface);
  background: var(--md-sys-color-surface-container-lowest);
  border: 1px solid var(--md-sys-color-outline);
  border-radius: var(--md-sys-shape-corner-medium);
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(72px, 1fr));
  gap: 12px;
}

.vote-card {
  aspect-ratio: 3 / 4;
  display: grid;
  place-items: center;
  color: var(--md-sys-color-primary);
  background: var(--md-sys-color-surface-container-lowest);
  border: 2px solid var(--md-sys-color-outline-variant);
  border-radius: var(--md-sys-shape-corner-large);
  box-shadow: var(--md-sys-elevation-1);
  font-size: 2rem;
  font-weight: var(--fw-600);
  transition: transform var(--transition-1), border-color var(--transition-1), background-color var(--transition-1);
}

.vote-card:not(:disabled):hover,
.vote-card.selected {
  transform: translateY(-3px);
  color: var(--md-sys-color-on-tertiary);
  background: var(--md-sys-color-tertiary);
  border-color: var(--md-sys-color-tertiary);
}

.participants-list {
  display: grid;
  gap: 10px;
}

.participant-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px;
  background: var(--md-sys-color-surface-container);
  border-radius: var(--md-sys-shape-corner-medium);
}

.participant-row strong,
.participant-row span,
.participant-row b {
  display: block;
}

.participant-row span {
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--fs-8);
  text-transform: capitalize;
}

.participant-row b {
  min-width: 52px;
  padding: 6px 10px;
  color: var(--md-sys-color-on-blue-container);
  background: var(--md-sys-color-blue-container);
  border-radius: var(--md-sys-shape-corner-full);
  text-align: center;
}

.primary-action,
.secondary-action,
.ghost-action,
.icon-action {
  min-height: 42px;
  padding: 0 16px;
  border-radius: var(--md-sys-shape-corner-full);
  font-weight: var(--fw-600);
}

.primary-action {
  color: var(--md-sys-color-on-primary);
  background: var(--md-sys-color-primary);
}

.secondary-action,
.icon-action {
  color: var(--md-sys-color-on-blue-container);
  background: var(--md-sys-color-blue-container);
}

.ghost-action {
  color: var(--md-sys-color-primary);
  border: 1px solid var(--md-sys-color-outline);
}

.icon-action {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 20px;
}

.stats-grid div {
  padding: 16px;
  background: var(--md-sys-color-surface-container);
  border-radius: var(--md-sys-shape-corner-large);
}

dt {
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--fs-8);
  font-weight: var(--fw-600);
  text-transform: uppercase;
}

dd {
  color: var(--md-sys-color-primary);
  font-size: 2rem;
  font-weight: var(--fw-600);
}

@media (min-width: 900px) {
  .room-grid {
    grid-template-columns: minmax(0, 1fr) 340px;
  }

  .story-panel,
  .reveal-panel {
    grid-column: 1;
  }

  .participants-panel {
    grid-column: 2;
    grid-row: 1 / span 2;
  }
}
</style>
