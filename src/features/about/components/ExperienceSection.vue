<template>
  <section class="experience">
    <h3 class="h3 experience-title">{{ t('about.experience.title') }}</h3>
    <ul class="experience-list">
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
import { experienceLinks } from '@/content/about/experience';
import ExperienceItem from '@/features/about/components/ExperienceItem.vue';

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

<style scoped>
/* .\src\features\about\components\ExperienceSection.vue */
.experience {
  margin-bottom: 15px;
}

.experience-title {
  color: var(--md-sys-color-on-surface);
  font-size: var(--fs-2);
  margin-bottom: 20px;
}

.experience-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  align-items: flex-start;
  gap: 20px 24px;
  margin: 0;
  padding: 24px 0 28px;
  overflow: hidden;
}

@media (max-width: 450px) {
  .experience-list {
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    padding-block: 18px 24px;
  }

  .experience-title {
    margin-bottom: 15px;
  }
}

@media (min-width: 450px) {
  .experience-item {
    min-width: 0;
  }
}

@media (min-width: 580px) {
  .experience-list {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 28px;
    padding: 32px 0 34px;
  }

  .experience-title {
    margin-bottom: 25px;
  }
}
</style>

