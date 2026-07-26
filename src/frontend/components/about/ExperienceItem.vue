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

