<template>
  <section class="ui-section experience-section" aria-labelledby="experience-title">
    <h3 id="experience-title" class="ui-section-title">
      <span class="ui-icon-box"><Briefcase aria-hidden="true" /></span>
      {{ t('resume.experience.title') }}
    </h3>

    <ol class="timeline">
      <TimelineItem
        v-for="experience in experienceItems"
        :key="experience.id"
        :title="t(`${experience.i18nBase}.position`)"
        :institution="t(`${experience.i18nBase}.company`)"
        :period="t(`${experience.i18nBase}.date`)"
        :text="t(`${experience.i18nBase}.description`)"
        :tags="experience.highlights"
      />
    </ol>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { Briefcase } from 'lucide-vue-next';
import TimelineItem from '@/features/resume/components/TimelineItem.vue';
import { resume } from '@/content/resume/jsonResume';

defineOptions({ name: 'ExperienceTimelineSection' });

const { t } = useI18n();
const experienceItems = resume.work;
</script>

<style scoped>
.experience-section {
  margin-top: 0;
}
</style>
