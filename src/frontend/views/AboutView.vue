<template>
  <article class="about active" data-page="about">
    <header>
      <h2 class="h2 article-title">{{ t('about.title') }}</h2>
    </header>

    <AboutTextSection />
    <ServicesSection />
    <ExperienceSection />

    <div class="modal-container">
      <div class="overlay"></div>
      <section class="testimonials-modal">
        <button class="modal-close-btn">
          <ion-icon name="close-outline"></ion-icon>
        </button>
      </section>
    </div>

  </article>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import AboutTextSection from '@/frontend/components/about/AboutTextSection.vue';
import ServicesSection from '@/frontend/components/about/ServicesSection.vue';
import ExperienceSection from "@/frontend/components/about/ExperienceSection.vue";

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

