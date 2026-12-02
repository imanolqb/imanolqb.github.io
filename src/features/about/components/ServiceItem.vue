<template>
  <li class="ui-card ui-card--interactive service-item">
    <span class="ui-icon-box">
      <component :is="icon" aria-hidden="true" />
    </span>
    <div>
      <h4 class="service-item__title">{{ title }}</h4>
      <p class="service-item__text">{{ text }}</p>
    </div>
  </li>
</template>

<script setup lang="ts">
import type { Component } from 'vue';

defineOptions({ name: 'ServiceItem' });

defineProps<{
  icon: Component;
  title: string;
  text: string;
}>();
</script>

<style scoped>
.service-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.25rem;
}

.service-item__title {
  margin-bottom: 0.35rem;
  font-size: var(--text-base);
}

.service-item__text {
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
}
</style>
