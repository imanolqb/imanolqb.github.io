<template>
  <section class="ui-section" aria-labelledby="orgs-title">
    <h3 id="orgs-title" class="ui-section-title">{{ t('about.experience.title') }}</h3>
    <ul class="org-list">
      <ExperienceItem
        v-for="experience in experiences"
        :key="experience.url"
        :icon="experience.icon"
        :alt="experience.alt"
        :url="experience.url"
      />
    </ul>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { experienceLinks } from '@/content/about/experience';
import ExperienceItem from '@/features/about/components/ExperienceItem.vue';

defineOptions({ name: 'ExperienceSection' });

const { t } = useI18n();
const experiences = experienceLinks;
</script>

<style scoped>
.org-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

@media (min-width: 640px) {
  .org-list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1280px) {
  .org-list {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}
</style>
