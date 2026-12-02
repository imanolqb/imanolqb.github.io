<template>
  <article class="ui-page" aria-labelledby="about-title">
    <header class="ui-page-header">
      <p class="ui-eyebrow">{{ t('navbar.about') }}</p>
      <h2 id="about-title" class="ui-page-title">{{ t('about.title') }}</h2>
    </header>

    <AboutTextSection />
    <ServicesSection />
    <ExperienceSection />
  </article>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AboutTextSection from '@/features/about/components/AboutTextSection.vue';
import ServicesSection from '@/features/about/components/ServicesSection.vue';
import ExperienceSection from '@/features/about/components/ExperienceSection.vue';

defineOptions({ name: 'AboutView' });

const { t } = useI18n();
</script>
