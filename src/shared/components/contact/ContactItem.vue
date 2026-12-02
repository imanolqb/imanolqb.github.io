<template>
  <li class="contact-item">
    <span class="ui-icon-box contact-item__icon">
      <component :is="icon" aria-hidden="true" />
    </span>
    <div class="contact-item__info">
      <p class="contact-item__title">{{ title }}</p>
      <a v-if="href" :href="href" class="contact-item__value contact-item__link">{{ content }}</a>
      <p v-else class="contact-item__value">{{ content }}</p>
    </div>
  </li>
</template>

<script setup lang="ts">
import type { Component } from 'vue';

defineOptions({ name: 'ContactItem' });

defineProps<{
  icon: Component;
  title: string;
  content: string;
  href?: string;
}>();
</script>

<style scoped>
.contact-item {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  min-width: 0;
}

.contact-item__info {
  min-width: 0;
}

.contact-item__title {
  color: var(--color-text-subtle);
  font-size: var(--text-xs);
  font-weight: var(--fw-600);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.contact-item__value {
  overflow: hidden;
  color: var(--color-text);
  font-size: var(--text-sm);
  line-height: var(--leading-snug);
  text-overflow: ellipsis;
}

.contact-item__link {
  display: block;
  white-space: nowrap;
  transition: color var(--transition-1);
}

.contact-item__link:hover {
  color: var(--color-accent);
}
</style>
