<template>
  <div class="filters" role="group" :aria-label="t('portfolio.filter_label')">
    <button
      v-for="filter in filters"
      :key="filter.value"
      type="button"
      class="filters__btn"
      :class="{ 'is-active': modelValue === filter.value }"
      :aria-pressed="modelValue === filter.value"
      @click="emit('update:modelValue', filter.value)"
    >
      {{ t(`portfolio.types.${filter.value}`) }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { portfolioFilters, type PortfolioFilterValue } from '@/content/portfolio/projects';

defineOptions({ name: 'ProjectFiltersSection' });

defineProps<{ modelValue: PortfolioFilterValue }>();
const emit = defineEmits<{ 'update:modelValue': [filter: PortfolioFilterValue] }>();

const { t } = useI18n();
const filters = portfolioFilters;
</script>

<style scoped>
/* En móvil, fila con scroll horizontal en vez de un desplegable */
.filters {
  display: flex;
  gap: 0.5rem;
  margin: 0 calc(-1 * clamp(1.25rem, 3.5vw, 2.5rem)) 1.5rem;
  padding: 0.25rem clamp(1.25rem, 3.5vw, 2.5rem);
  overflow-x: auto;
  scrollbar-width: none;
}

.filters::-webkit-scrollbar {
  display: none;
}

.filters__btn {
  flex-shrink: 0;
  padding: 0.5rem 1rem;
  color: var(--color-text-muted);
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: var(--fw-500);
  transition:
    color var(--transition-1),
    background-color var(--transition-1),
    border-color var(--transition-1),
    transform var(--transition-1);
}

.filters__btn:hover {
  color: var(--color-text);
  border-color: var(--color-border-strong);
}

.filters__btn:active {
  transform: scale(0.95);
}

.filters__btn.is-active {
  color: var(--color-on-accent);
  background: var(--color-accent);
  border-color: var(--color-accent);
}
</style>
