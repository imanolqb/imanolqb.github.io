<template>
  <article class="contact active" data-page="contact">
    <header>
      <h2 class="h2 article-title">{{ t('contact.title') }}</h2>
    </header>

    <ContactMap
      icon="mapbox"
      alt="Mapa de contacto"
    />
    <ContactForm />

  </article>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import ContactMap from '@/frontend/components/contact/ContactMap.vue';
import ContactForm from '@/frontend/components/contact/ContactForm.vue';

export default defineComponent({
  name: 'ContactView',
  components: {
    ContactMap,
    ContactForm
  },
  setup() {
    const { t } = useI18n();
    return {
      t,
    };
  }
});
</script>

