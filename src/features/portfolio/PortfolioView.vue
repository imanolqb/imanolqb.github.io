<template>
  <article class="ui-page" aria-labelledby="portfolio-title">
    <header class="ui-page-header">
      <p class="ui-eyebrow">{{ t('navbar.portfolio') }}</p>
      <h2 id="portfolio-title" class="ui-page-title">{{ t('portfolio.title') }}</h2>
    </header>

    <ProjectFiltersSection v-model="activeFilter" />
    <ProjectSection :active-filter="activeFilter" />
  </article>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import ProjectSection from '@/features/portfolio/components/ProjectSection.vue';
import ProjectFiltersSection from '@/features/portfolio/components/ProjectFiltersSection.vue';
import type { PortfolioFilterValue } from '@/content/portfolio/projects';

defineOptions({ name: 'PortfolioView' });

const { t } = useI18n();
const activeFilter = ref<PortfolioFilterValue>('all');
</script>
