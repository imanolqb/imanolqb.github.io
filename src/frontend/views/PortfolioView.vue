<template>
  <article class="portfolio active" data-page="portfolio">
    <header>
      <h2 class="h2 article-title">{{ t('portfolio.title') }}</h2>
    </header>

    <ProjectFiltersSection @filter-change="updateFilter" />
    <ProjectSection :activeFilter="activeFilter" />

    <div class="modal-container" data-modal-container>
      <div class="overlay" data-overlay></div>
      <section class="project-modal" data-project-modal>
        <button class="modal-close-btn" data-modal-close-btn>
          <ion-icon name="close-outline"></ion-icon>
        </button>

        <div class="modal-content">
          <!-- Project details will be dynamically inserted here -->
        </div>
      </section>
    </div>
  </article>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import ProjectSection from '@/frontend/components/portfolio/ProjectSection.vue';
import ProjectFiltersSection from '@/frontend/components/portfolio/ProjectFiltersSection.vue';

export default defineComponent({
  name: 'PortfolioView',
  components: {
    ProjectSection,
    ProjectFiltersSection
  },
  setup() {
    const { t } = useI18n();
    const activeFilter = ref('all');

    const updateFilter = (filter: string) => {
      activeFilter.value = filter;
    };

    return {
      t,
      activeFilter,
      updateFilter
    };
  }
});
</script>

