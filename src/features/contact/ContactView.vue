<template>
  <article class="ui-page" aria-labelledby="contact-title">
    <header class="ui-page-header">
      <p class="ui-eyebrow">{{ t('navbar.contact') }}</p>
      <h2 id="contact-title" class="ui-page-title">{{ t('contact.title') }}</h2>
    </header>

    <ContactForm />
  </article>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import ContactForm from '@/features/contact/components/ContactForm.vue';

defineOptions({ name: 'ContactView' });

const { t } = useI18n();
</script>
