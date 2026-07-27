<template>
  <article class="about" data-page="about" aria-labelledby="about-title">
    <header>
      <h2 id="about-title" class="h2 article-title">{{ t('about.title') }}</h2>
    </header>

    <AboutTextSection />
    <ServicesSection />
    <ExperienceSection />
  </article>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import AboutTextSection from '@/features/about/components/AboutTextSection.vue';
import ServicesSection from '@/features/about/components/ServicesSection.vue';
import ExperienceSection from '@/features/about/components/ExperienceSection.vue';

export default defineComponent({
  name: 'AboutView',
  components: {
    AboutTextSection,
    ServicesSection,
    ExperienceSection
  },
  setup() {
    const { t } = useI18n();
    return { t };
  }
});
</script>

<style scoped>
/* .\src\features\about\AboutView.vue */
.about {
  background: var(--md-sys-color-surface-container-low);
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--md-sys-shape-corner-extra-large);
  padding: 15px;
  box-shadow: var(--md-sys-elevation-1);
  z-index: 1;
  animation: fade 0.5s ease backwards;
}

@keyframes fade {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

.article-title {
  position: relative;
  padding-bottom: 7px;
  color: var(--md-sys-color-on-surface);
  font-size: var(--fs-1);
  text-transform: none;
  margin-bottom: 15px;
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
  .about {
    padding: 30px;
    width: 520px;
    margin-inline: auto;
  }

  .article-title {
    padding-bottom: 15px;
    font-weight: var(--fw-600);
  }

  .article-title::after {
    width: 40px;
    height: 5px;
  }
}

@media (min-width: 768px) {
  .about {
    width: 700px;
  }
}

@media (min-width: 1024px) {
  .about {
    width: 950px;
    box-shadow: var(--md-sys-elevation-2);
  }
}

@media (min-width: 1250px) {
  .about {
    width: auto;
    min-height: 100%;
  }
}
</style>

