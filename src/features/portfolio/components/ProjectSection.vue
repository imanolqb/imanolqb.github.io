<template>
  <TransitionGroup name="project" tag="ul" class="project-grid">
    <ProjectItem
      v-for="project in filteredProjects"
      :key="project.id"
      :image="project.image"
      :placeholder-icon="project.placeholderIcon"
      :url="project.url"
      :title="t(`portfolio.projects.${project.id}.title`)"
      :kind="t(`portfolio.types.${project.category}`)"
      :period="project.period"
      :description="t(`portfolio.projects.${project.id}.description`)"
      :stack="project.stack"
      :cta="t('portfolio.view_code')"
    />
  </TransitionGroup>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { getProjectsByFilter, type PortfolioFilterValue } from '@/content/portfolio/projects';
import ProjectItem from '@/features/portfolio/components/ProjectItem.vue';

defineOptions({ name: 'ProjectSection' });

const props = withDefaults(defineProps<{ activeFilter?: PortfolioFilterValue }>(), {
  activeFilter: 'all'
});

const { t } = useI18n();
const filteredProjects = computed(() => getProjectsByFilter(props.activeFilter));
</script>

<style scoped>
.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
  gap: 1rem;
}

.project-enter-active,
.project-leave-active {
  transition: opacity var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out);
}

.project-enter-from,
.project-leave-to {
  opacity: 0;
  transform: scale(0.97);
}

.project-leave-active {
  position: absolute;
  visibility: hidden;
}
</style>
