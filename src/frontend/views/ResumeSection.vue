<template>
  <article :class="articleClass" data-page="resume">
    <header>
      <h2 class="h2 article-title">{{ t('resume.title') }}</h2>
    </header>

    <EducationSection />
    <ExperienceTimelineSection />

    <a
        :href="cvHref"
        download
        class="download-cv-btn"
    >
      {{ t('resume.download_cv') }}
    </a>
  </article>
</template>

<script lang="ts">
import { defineComponent, computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import EducationSection from '@/frontend/components/resume/EducationSection.vue';
import ExperienceTimelineSection from '@/frontend/components/resume/ExperienceTimelineSection.vue';
import { getCvHref } from '@/backend/resume/cv';

export default defineComponent({
  name: 'ResumeView',
  components: {
    EducationSection,
    ExperienceTimelineSection
  },
  setup() {
    const { t, locale } = useI18n();
    const route = useRoute();

    const cvHref = ref(getCvHref(locale.value));

    watch(locale, (nuevo) => {
      cvHref.value = getCvHref(nuevo);
    });

    const articleClass = computed(() => {
      return route.name === 'resume' ? 'resume active' : 'resume';
    });

    return {
      t,
      articleClass,
      cvHref
    };
  }
});
</script>

