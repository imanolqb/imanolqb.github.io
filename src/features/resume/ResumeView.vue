<template>
  <article class="ui-page" aria-labelledby="resume-title">
    <header class="ui-page-header resume-header">
      <div>
        <p class="ui-eyebrow">{{ t('navbar.resume') }}</p>
        <h2 id="resume-title" class="ui-page-title">{{ t('resume.title') }}</h2>
      </div>
      <a :href="cvHref" download class="ui-btn ui-btn--primary">
        <Download aria-hidden="true" />
        {{ t('resume.download_cv') }}
      </a>
    </header>

    <ExperienceTimelineSection />
    <EducationSection />
    <SkillsSection />
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { Download } from 'lucide-vue-next';
import EducationSection from '@/features/resume/components/EducationSection.vue';
import ExperienceTimelineSection from '@/features/resume/components/ExperienceTimelineSection.vue';
import SkillsSection from '@/features/resume/components/SkillsSection.vue';
import { getCvHref } from '@/content/resume/cv';

defineOptions({ name: 'ResumeView' });

const { t, locale } = useI18n();
const cvHref = computed(() => getCvHref(locale.value));
</script>

<style scoped>
.resume-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
}
</style>
