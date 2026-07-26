<template>
  <section class="experience">
    <h3 class="h3 experience-title">{{ t('about.experience.title') }}</h3>
    <ul class="experience-list has-scrollbar">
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

<script lang="ts">
import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import { experienceLinks } from '@/backend/about/experience';
import ExperienceItem from '@/frontend/components/about/ExperienceItem.vue';

export default defineComponent({
  name: 'ExperienceSection',
  components: {
    ExperienceItem
  },
  setup() {
    const { t } = useI18n();

    return {
      t,
      experiences: experienceLinks
    };
  }
});
</script>

