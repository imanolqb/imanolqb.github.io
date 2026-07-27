<template>
  <article class="resume" data-page="resume" aria-labelledby="resume-title">
    <header>
      <h2 id="resume-title" class="h2 article-title">{{ t('resume.title') }}</h2>
    </header>

    <EducationSection />
    <ExperienceTimelineSection />

    <a
        :href="cvHref"
        download
        class="download-cv-btn"
        :aria-label="t('resume.download_cv')"
    >
      {{ t('resume.download_cv') }}
    </a>
  </article>
</template>

<script lang="ts">
import { computed, defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import EducationSection from '@/features/resume/components/EducationSection.vue';
import ExperienceTimelineSection from '@/features/resume/components/ExperienceTimelineSection.vue';
import { getCvHref } from '@/content/resume/cv';

export default defineComponent({
  name: 'ResumeView',
  components: {
    EducationSection,
    ExperienceTimelineSection
  },
  setup() {
    const { t, locale } = useI18n();
    const cvHref = computed(() => getCvHref(locale.value));

    return {
      t,
      cvHref
    };
  }
});
</script>

<style scoped>
/* .\src\features\resume\ResumeView.vue */
.resume {
  background: var(--md-sys-color-surface-container-low);
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--md-sys-shape-corner-extra-large);
  padding: 15px;
  box-shadow: var(--md-sys-elevation-1);
  z-index: 1;
  animation: fade 0.5s ease backwards;
}

.download-cv-btn {
  display: inline-block;
  margin-top: 10px;
  padding: 10px 18px;
  background: var(--md-sys-color-primary);
  color: var(--md-sys-color-on-primary);
  border-radius: var(--md-sys-shape-corner-full);
  text-decoration: none;
  font-weight: var(--fw-600);
  box-shadow: var(--md-sys-elevation-1);
  transition: background-color var(--transition-1), box-shadow var(--transition-1);
}
.download-cv-btn:hover {
  background: var(--md-sys-color-tertiary);
  color: var(--md-sys-color-on-tertiary);
  box-shadow: var(--md-sys-elevation-2);
}


.article-title {
  position: relative;
  padding-bottom: 7px;
  margin-bottom: 30px;
}

.article-title::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 30px;
  height: 3px;
  background: var(--md-sys-color-tertiary);
  border-radius: var(--md-sys-shape-corner-full);
}

@media (min-width: 580px) {
  .resume {
    padding: 30px;
  }

  .article-title {
    padding-bottom: 15px;
  }

  .article-title::after {
    width: 40px;
    height: 5px;
  }
}
</style>

