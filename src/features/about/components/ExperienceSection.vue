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
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 15px;
  padding: 25px;
  overflow-x: auto;
  scroll-behavior: smooth;
  overscroll-behavior-inline: contain;
  scroll-snap-type: inline mandatory;
  scroll-padding-inline: 25px;
}

@media (max-width: 450px) {
  .experience-list {
    justify-content: flex-start;
    padding: 25px 25px 25px;
  }

  .experience-title {
    margin-bottom: 15px;
  }
}

@media (min-width: 450px) {
  .experience-item {
    min-width: calc(33.33% - 10px);
  }
}

@media (min-width: 580px) {
  .experience-list {
    gap: 50px;
    margin: 0 -30px;
    padding: 45px;
    scroll-padding-inline: 60px;
  }

  .experience-title {
    margin-bottom: 25px;
  }
}
</style>

