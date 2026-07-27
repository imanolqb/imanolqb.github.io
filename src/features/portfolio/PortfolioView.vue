<template>
  <article class="portfolio" data-page="portfolio" aria-labelledby="portfolio-title">
    <header>
      <h2 id="portfolio-title" class="h2 article-title">{{ t('portfolio.title') }}</h2>
    </header>

    <ProjectFiltersSection @filter-change="updateFilter" />
    <ProjectSection :activeFilter="activeFilter" />
  </article>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import ProjectSection from '@/features/portfolio/components/ProjectSection.vue';
import ProjectFiltersSection from '@/features/portfolio/components/ProjectFiltersSection.vue';
import type { PortfolioFilterValue } from '@/content/portfolio/projects';

defineOptions({
  name: 'PortfolioView'
});

const { t } = useI18n();
const activeFilter = ref<PortfolioFilterValue>('all');

function updateFilter(filter: PortfolioFilterValue) {
  activeFilter.value = filter;
}
</script>

<style scoped>
/* .\src\features\portfolio\PortfolioView.vue */
.portfolio {
  background: var(--md-sys-color-surface-container-low);
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--md-sys-shape-corner-extra-large);
  padding: 15px;
  box-shadow: var(--md-sys-elevation-1);
  z-index: 1;
  animation: fade 0.5s ease backwards;
}

@keyframes fade {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

.article-title {
  position: relative;
  padding-bottom: 7px;
  color: var(--md-sys-color-on-surface);
  font-size: var(--fs-1);
  text-transform: none;
  margin-bottom: 15px;
}

.article-title::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 30px;
  height: 3px;
  background: var(--md-sys-color-tertiary);
  border-radius: var(--md-sys-shape-corner-full);
}

@media (min-width: 580px) {
  .portfolio {
    padding: 30px;
    width: 520px;
    margin-inline: auto;
  }

  .article-title {
    padding-bottom: 15px;
    font-weight: var(--fw-600);
  }

  .article-title::after {
    width: 40px;
    height: 5px;
  }

}

@media (min-width: 768px) {
  .portfolio {
    width: 700px;
  }

}

@media (min-width: 1024px) {
  .portfolio {
    width: 950px;
    box-shadow: var(--md-sys-elevation-2);
  }
}

@media (min-width: 1250px) {
  .portfolio {
    width: auto;
    min-height: 100%;
  }
}
</style>

