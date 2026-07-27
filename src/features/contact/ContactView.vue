<template>
  <article class="contact" data-page="contact" aria-labelledby="contact-title">
    <header>
      <h2 id="contact-title" class="h2 article-title">{{ t('contact.title') }}</h2>
    </header>

    <ContactMap />
    <ContactForm />

  </article>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import ContactMap from '@/features/contact/components/ContactMap.vue';
import ContactForm from '@/features/contact/components/ContactForm.vue';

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

<style scoped>
/* .\src\features\contact\ContactView.vue */
.contact {
  background: var(--eerie-black-2);
  border: 1px solid var(--jet);
  border-radius: 20px;
  padding: 15px;
  box-shadow: var(--shadow-1);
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
  color: var(--white-2);
  font-size: var(--fs-1);
  text-transform: capitalize;
  margin-bottom: 15px;
}

.article-title::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 30px;
  height: 3px;
  background: var(--text-gradient-yellow);
  border-radius: 3px;
}

@media (min-width: 580px) {
  .contact {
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
  .contact {
    width: 700px;
  }
}

@media (min-width: 1024px) {
  .contact {
    width: 950px;
    box-shadow: var(--shadow-5);
  }
}

@media (min-width: 1250px) {
  .contact {
    width: auto;
    min-height: 100%;
  }
}
</style>

