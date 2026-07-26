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
          @click="toggleSelectList"
        >
          <div class="select-value">
            {{ t(`portfolio.filters.${activeFilter}`) }}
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
              {{ t(`portfolio.filters.${filter.value}`) }}
            </button>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { portfolioFilters, type PortfolioFilterValue } from '@/backend/portfolio/projects';

export default defineComponent({
  name: 'ProjectFiltersSection',
  emits: ['filter-change'],
  setup(_, { emit }) {
    const { t } = useI18n();
    const activeFilter = ref<PortfolioFilterValue>('all');
    const showSelectList = ref(false);

    const setActiveFilter = (filter: PortfolioFilterValue) => {
      activeFilter.value = filter;
      emit('filter-change', filter);
    };

    const toggleSelectList = () => {
      showSelectList.value = !showSelectList.value;
    };

    const selectFilter = (filter: PortfolioFilterValue) => {
      setActiveFilter(filter);
      showSelectList.value = false;
    };

    return {
      t,
      filters: portfolioFilters,
      activeFilter,
      showSelectList,
      setActiveFilter,
      toggleSelectList,
      selectFilter
    };
  }
});
</script>

