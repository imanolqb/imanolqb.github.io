<template>
  <li class="experience-item">
    <a :href="url" target="_blank" rel="noopener noreferrer">
      <img :src="icon" :alt="alt">
    </a>
  </li>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'ExperienceItem',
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
  },
});
</script>

<style scoped>
/* .\src\features\about\components\ExperienceItem.vue */
.experience-item {
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 0;
}

.experience-item a {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  min-height: 150px;
  padding: 8px;
}

.experience-item img {
  filter: grayscale(1);
  transition: var(--transition-1);
  display: block;
  max-width: min(220px, 100%);
  max-height: 145px;
  width: auto;
  height: auto;
  object-fit: contain;
}

.experience-item img:hover {
  filter: grayscale(0);
}

@media (min-width: 450px) {
  .experience-item {
    min-width: 0;
  }
}

@media (min-width: 580px) {
  .experience-item {
    min-width: 0;
  }

  .experience-item a {
    min-height: 165px;
  }

  .experience-item img {
    max-width: min(240px, 100%);
    max-height: 155px;
  }
}
</style>

