<template>
  <section class="contact-form">
    <h3 class="h3 form-title">{{ t('contact.contact-form.title') }}</h3>
    <form @submit.prevent="submitForm" class="form" data-form>
      <div class="input-wrapper">
        <input
            type="text"
            name="fullname"
            class="form-input"
            :placeholder="t('contact.contact-form.name')"
            required
        >

        <input
            type="email"
            name="email"
            class="form-input"
            :placeholder="t('contact.contact-form.email')"
            required
        >
      </div>

      <textarea
          name="message"
          class="form-input"
          :placeholder="t('contact.contact-form.message')"
          required
      ></textarea>

      <button class="form-btn" type="submit">
        <ion-icon :icon="paperPlaneOutline" class="ion-icon"></ion-icon>
        <span>{{ t('contact.contact-form.send') }}</span>
      </button>
    </form>
  </section>
</template>

<script>
import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import { IonIcon } from '@ionic/vue';
import { paperPlaneOutline } from 'ionicons/icons';

export default defineComponent({
  name: 'ContactForm',
  components: {
    IonIcon
  },
  setup() {
    const { t } = useI18n();

    return {
      t,
      paperPlaneOutline
    };
  }
});
</script>

