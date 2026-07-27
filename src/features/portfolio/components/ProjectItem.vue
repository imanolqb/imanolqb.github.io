<template>
  <li class="project-item">
    <a
      :href="url"
      target="_blank"
      rel="noopener noreferrer"
      class="project-link"
      :aria-label="`${title} - ${kind}`"
    >
      <div class="image-container">
        <img :src="icon" :alt="alt" class="project-image">
        <div class="project-overlay">
          <h3 class="project-title">{{ title }}</h3>
          <p class="project-kind">{{ kind }}</p>
        </div>
      </div>
      <div class="project-meta">
        <time class="project-period">{{ period }}</time>
        <p class="project-description">{{ description }}</p>
      </div>
    </a>
  </li>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'ProjectItem',
  props: {
    icon: {
      type: String,
      required: true
    },
    url: {
      type: String,
      required: true
    },
    alt: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    kind: {
      type: String,
      required: true
    },
    period: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
  },
});
</script>

<style scoped>
/* .\src\features\portfolio\components\ProjectItem.vue */
.project-item {
  display: flex;
  min-width: 100%;
  width: 100%;
  scroll-snap-align: center;
  border-radius: var(--md-sys-shape-corner-large);
  overflow: hidden;
  background: var(--md-sys-color-blue-container);
  box-shadow: var(--md-sys-elevation-1);
  transition: transform var(--transition-1), box-shadow var(--transition-1);
}

.project-link {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  text-decoration: none;
  color: inherit;
}

.image-container {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.project-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(0.15) saturate(0.95);
  transition: transform var(--transition-1), filter var(--transition-1);
}

.project-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  background: linear-gradient(to top, rgba(28, 34, 27, 0.82) 0%, rgba(28, 34, 27, 0) 100%);
  color: white;
}

.project-title {
  margin-bottom: 4px;
  font-weight: var(--fw-600);
  background-color: var(--md-sys-color-tertiary);
  color: var(--md-sys-color-on-tertiary);
  padding: 4px 10px;
  border-radius: var(--md-sys-shape-corner-full);
  display: inline-block;
}

.project-kind {
  font-size: 0.8rem;
  opacity: 0.8;
}

.project-meta {
  flex: 1;
  padding: 16px;
  background: var(--md-sys-color-surface-container);
  border: 1px solid var(--md-sys-color-outline-variant);
  border-top: none;
  border-radius: 0 0 var(--md-sys-shape-corner-large) var(--md-sys-shape-corner-large);
}

.project-period {
  display: block;
  font-size: 0.8rem;
  color: var(--md-sys-color-primary);
  margin-bottom: 8px;
}

.project-description {
  font-size: 0.9rem;
  color: var(--md-sys-color-on-surface-variant);
  line-height: 1.4;
}

.project-item:hover {
  transform: translateY(-5px);
  box-shadow: var(--md-sys-elevation-3);
}

.project-item:hover .project-image {
  filter: grayscale(0);
  transform: scale(1.05);
}

@media (min-width: 450px) {
  .project-item {
    min-width: calc(50% - 10px);
  }
}

@media (min-width: 768px) {
  .project-item {
    min-width: calc(33.33% - 20px);
  }

  .image-container {
    height: 240px;
  }
}

@media (min-width: 1024px) {
  .project-item {
    min-width: calc(25% - 24px);
  }
}

.project-item > .project-link { min-height: 100%; }
</style>

