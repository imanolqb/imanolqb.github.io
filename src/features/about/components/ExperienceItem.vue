<template>
  <li>
    <a :href="url" target="_blank" rel="noopener noreferrer" class="ui-card ui-card--interactive org-tile" :title="alt">
      <img :src="icon" :alt="alt" loading="lazy">
    </a>
  </li>
</template>

<script setup lang="ts">
defineOptions({ name: 'ExperienceItem' });

defineProps<{
  icon: string;
  url: string;
  alt: string;
}>();
</script>

<style scoped>
.org-tile {
  display: block;
  height: 6.5rem;
  padding: 1rem 1.25rem;
}

.org-tile img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: grayscale(1);
  opacity: 0.75;
  transition: filter var(--transition-2), opacity var(--transition-2);
}

.org-tile:hover img,
.org-tile:focus-visible img {
  filter: grayscale(0);
  opacity: 1;
}

/* Los logos están pensados para fondo claro: en tema oscuro se invierten a gris claro. */
:global(:root:not([data-theme='light']) .org-tile img) {
  filter: grayscale(1) invert(1) brightness(1.6);
}

:global(:root:not([data-theme='light']) .org-tile:hover img) {
  filter: grayscale(1) invert(1) brightness(2);
}
</style>
