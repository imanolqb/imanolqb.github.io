<template>
  <li class="ui-card ui-card--interactive project">
    <figure class="project__media">
      <img :src="icon" :alt="alt" loading="lazy">
    </figure>

    <div class="project__body">
      <div class="project__meta">
        <span class="ui-chip">{{ kind }}</span>
        <span class="project__period">{{ period }}</span>
      </div>

      <h3 class="project__title">
        <a :href="url" target="_blank" rel="noopener noreferrer" class="project__link">
          {{ title }}
        </a>
      </h3>
      <p class="project__description">{{ description }}</p>

      <span class="project__cta" aria-hidden="true">
        GitHub
        <ArrowUpRight />
      </span>
    </div>
  </li>
</template>

<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next';

defineOptions({ name: 'ProjectItem' });

defineProps<{
  icon: string;
  url: string;
  alt: string;
  title: string;
  kind: string;
  period: string;
  description: string;
}>();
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
