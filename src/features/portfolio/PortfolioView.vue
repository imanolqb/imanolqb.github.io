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
  background: var(--eerie-black-2);
  border: 1px solid var(--jet);
  border-radius: 20px;
  padding: 15px;
  box-shadow: var(--shadow-1);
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
  color: var(--white-2);
  font-size: var(--fs-1);
  text-transform: capitalize;
  margin-bottom: 15px;
}

.article-title::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 30px;
  height: 3px;
  background: var(--text-gradient-yellow);
  border-radius: 3px;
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
    box-shadow: var(--shadow-5);
  }
}

@media (min-width: 1250px) {
  .portfolio {
    width: auto;
    min-height: 100%;
  }
}
</style>

