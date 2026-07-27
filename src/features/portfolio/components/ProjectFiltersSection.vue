<template>
  <section class="filters-section">
    <div class="filter-controls">
      <ul class="filter-list">
        <li
          v-for="filter in filters"
          :key="`filter-${filter.value}`"
          class="filter-item"
        >
          <button
            :class="{ active: activeFilter === filter.value }"
            :aria-pressed="activeFilter === filter.value"
            @click="setActiveFilter(filter.value)"
          >
            {{ t(`portfolio.types.${filter.value}`) }}
          </button>
        </li>
      </ul>

      <div class="filter-select-box">
        <button
          class="filter-select"
          aria-haspopup="listbox"
          :aria-expanded="showSelectList"
          :aria-label="t('portfolio.filter_label')"
          @click="toggleSelectList"
        >
          <div class="select-value">
            {{ t(`portfolio.types.${activeFilter}`) }}
          </div>
          <div class="select-icon">
            <ion-icon name="chevron-down"></ion-icon>
          </div>
        </button>

        <ul
          v-show="showSelectList"
          class="select-list"
          role="listbox"
        >
          <li
            v-for="filter in filters"
            :key="`select-${filter.value}`"
            role="option"
          >
            <button
              :aria-selected="activeFilter === filter.value"
              @click="selectFilter(filter.value)"
            >
              {{ t(`portfolio.types.${filter.value}`) }}
            </button>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { portfolioFilters, type PortfolioFilterValue } from '@/content/portfolio/projects';

defineOptions({
  name: 'ProjectFiltersSection'
});

const emit = defineEmits<{
  'filter-change': [filter: PortfolioFilterValue];
}>();

const { t } = useI18n();
const filters = portfolioFilters;
const activeFilter = ref<PortfolioFilterValue>('all');
const showSelectList = ref(false);

function setActiveFilter(filter: PortfolioFilterValue) {
  activeFilter.value = filter;
  emit('filter-change', filter);
}

function toggleSelectList() {
  showSelectList.value = !showSelectList.value;
}

function selectFilter(filter: PortfolioFilterValue) {
  setActiveFilter(filter);
  showSelectList.value = false;
}
</script>

<style scoped>
/* .\src\features\portfolio\components\ProjectFiltersSection.vue */
.filters-section {
  margin-bottom: 30px;
}

.filter-controls {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.filter-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding-left: 5px;
}

.filter-item button {
  color: var(--light-gray);
  font-size: var(--fs-5);
  transition: var(--transition-1);
  padding: 8px 16px;
  border-radius: 8px;
  background: transparent;
  border: 1px solid var(--jet);
  cursor: pointer;
}

.filter-item button:hover {
  color: var(--light-gray-70);
}

.filter-item button.active {
  color: var(--orange-yellow-crayola);
  border-color: var(--orange-yellow-crayola);
}

.filter-select-box {
  position: relative;
  display: none;
}

.filter-select {
  background: var(--eerie-black-2);
  color: var(--light-gray);
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--jet);
  border-radius: 14px;
  font-size: var(--fs-6);
  font-weight: var(--fw-300);
  cursor: pointer;
}

.select-list {
  background: var(--eerie-black-2);
  position: absolute;
  top: calc(100% + 6px);
  width: 100%;
  padding: 6px;
  border: 1px solid var(--jet);
  border-radius: 14px;
  z-index: 2;
}

.select-item button {
  background: var(--eerie-black-2);
  color: var(--light-gray);
  font-size: var(--fs-6);
  font-weight: var(--fw-300);
  width: 100%;
  padding: 8px 10px;
  border-radius: 8px;
  text-align: left;
  cursor: pointer;
}

.select-item button:hover {
  background: hsl(240, 2%, 20%);
}

@media (min-width: 580px) {
  .filter-select-box {
    display: none;
  }
}

@media (min-width: 768px) {
  .filter-list {
    display: flex;
  }

  .filter-select-box {
    display: none;
  }
}
</style>

