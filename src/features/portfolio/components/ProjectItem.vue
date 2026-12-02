<template>
  <li class="ui-card ui-card--interactive project">
    <figure class="project__media" :class="{ 'project__media--placeholder': !image }">
      <img v-if="image" :src="image" alt="" loading="lazy">
      <component :is="placeholderIcon" v-else class="project__placeholder-icon" aria-hidden="true" />
    </figure>

    <div class="project__body">
      <div class="project__meta">
        <span class="ui-chip">{{ kind }}</span>
        <span v-if="period" class="project__period">{{ period }}</span>
      </div>

      <h3 class="project__title">
        <a :href="url" target="_blank" rel="noopener noreferrer" class="project__link">
          {{ title }}
        </a>
      </h3>
      <p class="project__description">{{ description }}</p>

      <ul class="ui-chip-list project__stack" :aria-label="kind">
        <li v-for="item in stack" :key="item" class="ui-chip">{{ item }}</li>
      </ul>

      <span class="project__cta" aria-hidden="true">
        {{ cta }}
        <ArrowUpRight />
      </span>
    </div>
  </li>
</template>

<script setup lang="ts">
import type { Component } from 'vue';
import { ArrowUpRight } from 'lucide-vue-next';

defineOptions({ name: 'ProjectItem' });

withDefaults(defineProps<{
  image?: string;
  placeholderIcon: Component;
  url: string;
  title: string;
  kind: string;
  period?: string;
  description: string;
  stack?: string[];
  cta: string;
}>(), {
  image: undefined,
  period: undefined,
  stack: () => []
});
</script>

<style scoped>
.project {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.project__media {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--color-surface-3);
  border-bottom: 1px solid var(--color-border);
}

.project__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 500ms var(--ease-out);
}

.project__media--placeholder {
  display: grid;
  place-items: center;
  background:
    radial-gradient(circle at 30% 20%, var(--color-accent-soft), transparent 60%),
    linear-gradient(135deg, var(--color-surface-3), var(--color-surface-2));
}

.project__placeholder-icon {
  width: 3rem;
  height: 3rem;
  color: var(--color-accent);
  opacity: 0.85;
  transition: transform 500ms var(--ease-out);
}

.project:hover .project__placeholder-icon {
  transform: scale(1.08) rotate(-4deg);
}

.project__stack {
  margin-top: 0.9rem;
}

.project:hover .project__media img {
  transform: scale(1.04);
}

.project__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.1rem 1.25rem 1.25rem;
}

.project__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.project__period {
  color: var(--color-text-subtle);
  font-size: var(--text-xs);
  font-variant-numeric: tabular-nums;
}

.project__title {
  margin-top: 0.75rem;
  font-size: var(--text-lg);
}

/* Toda la tarjeta es clicable, pero el enlace real es el título (accesible) */
.project__link::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
}

.project__description {
  flex: 1;
  margin-top: 0.4rem;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
}

.project__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  margin-top: 1rem;
  color: var(--color-accent);
  font-size: var(--text-sm);
  font-weight: var(--fw-600);
}

.project__cta svg {
  width: 1rem;
  height: 1rem;
  transition: transform var(--transition-1);
}

.project:hover .project__cta svg {
  transform: translate(2px, -2px);
}
</style>
