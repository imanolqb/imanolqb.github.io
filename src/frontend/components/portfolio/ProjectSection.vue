<template>
  <section class="project-section" ref="projectSectionRef">
    <ul class="project-list">
      <ProjectItem
        v-for="project in filteredProjects"
        :key="project.url"
        :icon="project.icon"
        :alt="project.title"
        :url="project.url"
        :title="project.title"
        :kind="project.kind"
        :period="project.period"
        :description="project.description"
      />
    </ul>
  </section>
</template>

<script lang="ts">
import { computed, defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import { getProjectsByFilter } from '@/backend/portfolio/projects';
import ProjectItem from '@/frontend/components/portfolio/ProjectItem.vue';

export default defineComponent({
  name: 'ProjectSection',
  components: {
    ProjectItem
  },
  props: {
    activeFilter: {
      type: String,
      required: true,
      default: 'all'
    }
  },
  setup(props) {
    const { t } = useI18n();
    const filteredProjects = computed(() => getProjectsByFilter(props.activeFilter));

    return {
      t,
      filteredProjects
    };
  }
});
</script>

