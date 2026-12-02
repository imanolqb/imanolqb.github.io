<template>
  <section class="ui-section" aria-labelledby="education-title">
    <h3 id="education-title" class="ui-section-title">
      <span class="ui-icon-box"><GraduationCap aria-hidden="true" /></span>
      {{ t('resume.education.title') }}
    </h3>

    <ol class="timeline">
      <TimelineItem
        v-for="education in educationItems"
        :key="education.id"
        :title="t(`${education.i18nBase}.title`)"
        :institution="t(`${education.i18nBase}.institution`)"
        :period="t(`${education.i18nBase}.date`)"
        :text="t(`${education.i18nBase}.description`)"
      />
    </ol>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { GraduationCap } from 'lucide-vue-next';
import TimelineItem from '@/features/resume/components/TimelineItem.vue';
import { resume } from '@/content/resume/jsonResume';

defineOptions({ name: 'EducationSection' });

const { t } = useI18n();
const educationItems = resume.education;
</script>
