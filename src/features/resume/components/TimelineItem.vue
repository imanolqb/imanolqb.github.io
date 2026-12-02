<template>
  <li class="timeline-item">
    <div class="ui-card ui-card--interactive timeline-item__card">
      <p class="timeline-item__period" v-html="period"></p>
      <h4 class="timeline-item__title" v-html="title"></h4>
      <p v-if="institution" class="timeline-item__institution" v-html="institution"></p>
      <p class="timeline-item__text" v-html="text"></p>
      <ul v-if="tags.length" class="ui-chip-list timeline-item__tags">
        <li v-for="tag in tags" :key="tag" class="ui-chip">{{ tag }}</li>
      </ul>
    </div>
  </li>
</template>

<script setup lang="ts">
defineOptions({ name: 'TimelineItem' });

withDefaults(defineProps<{
  title: string;
  institution?: string;
  period: string;
  text: string;
  tags?: string[];
}>(), {
  institution: '',
  tags: () => []
});
</script>

<style scoped>
.timeline-item {
  position: relative;
  padding-left: 1.75rem;
}

.timeline-item + .timeline-item {
  margin-top: 1rem;
}

/* Línea vertical */
.timeline-item::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: -1rem;
  left: 0.3rem;
  width: 2px;
  background: var(--color-border);
}

.timeline-item:last-child::before {
  bottom: auto;
  height: 1.5rem;
}

/* Punto */
.timeline-item::after {
  content: '';
  position: absolute;
  top: 1.35rem;
  left: 0;
  width: 0.75rem;
  height: 0.75rem;
  background: var(--color-accent);
  border-radius: 50%;
  box-shadow: 0 0 0 4px var(--color-accent-soft);
}

.timeline-item__card {
  padding: 1.1rem 1.25rem;
}

.timeline-item__period {
  color: var(--color-accent);
  font-size: var(--text-xs);
  font-weight: var(--fw-600);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.timeline-item__title {
  margin-top: 0.35rem;
  font-size: var(--text-lg);
}

.timeline-item__institution {
  margin-top: 0.15rem;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  font-weight: var(--fw-500);
}

.timeline-item__institution :deep(i) {
  font-style: normal;
}

.timeline-item__text {
  margin-top: 0.65rem;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
}

.timeline-item__tags {
  margin-top: 0.85rem;
}
</style>
