<template>
  <li class="project-item">
    <a :href="url" target="_blank" rel="noopener noreferrer" class="project-link">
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

