<template>
  <section class="project-section">
    <ul class="project-list">
      <ProjectItem
        v-for="project in filteredProjects"
        :key="project.url"
        :icon="project.icon"
        :alt="t(`portfolio.projects.${project.id}.title`)"
        :url="project.url"
        :title="t(`portfolio.projects.${project.id}.title`)"
        :kind="t(`portfolio.types.${project.category}`)"
        :period="project.period"
        :description="t(`portfolio.projects.${project.id}.description`)"
      />
    </ul>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { getProjectsByFilter, type PortfolioFilterValue } from '@/content/portfolio/projects';
import ProjectItem from '@/features/portfolio/components/ProjectItem.vue';

const props = withDefaults(defineProps<{
  activeFilter: PortfolioFilterValue;
}>(), {
  activeFilter: 'all'
});

defineOptions({
  name: 'ProjectSection'
});

const { t } = useI18n();
const filteredProjects = computed(() => getProjectsByFilter(props.activeFilter));
</script>

<style scoped>
/* .\src\features\portfolio\components\ProjectSection.vue */
.project-section {
  margin-bottom: 30px;
}

.project-section-title {
  color: var(--md-sys-color-on-surface);
  font-size: var(--fs-2);
  margin-bottom: 20px;
}

.project-list {
  display: grid;
  grid-template-columns: 1fr;
  align-items: stretch;
  gap: 30px;
  list-style: none;
  padding: 0;
  margin: 0;
}

@media (min-width: 580px) {
  .project-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .project-list {
    grid-template-columns: repeat(3, 1fr);
  }

  .project-section-title {
    margin-bottom: 25px;
  }
}
</style>

