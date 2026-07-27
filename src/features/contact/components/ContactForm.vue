<template>
  <section class="contact-form">
    <h3 class="h3 form-title">{{ t('contact.contact-form.title') }}</h3>
    <form @submit.prevent="submitForm" class="form" data-form>
      <div class="input-wrapper">
        <label class="sr-only" for="contact-name">
          {{ t('contact.contact-form.name') }}
        </label>
        <input
            id="contact-name"
            v-model="form.fullName"
            type="text"
            name="fullname"
            class="form-input"
            :placeholder="t('contact.contact-form.name')"
            autocomplete="name"
            required
        >

        <label class="sr-only" for="contact-email">
          {{ t('contact.contact-form.email') }}
        </label>
        <input
            id="contact-email"
            v-model="form.email"
            type="email"
            name="email"
            class="form-input"
            :placeholder="t('contact.contact-form.email')"
            autocomplete="email"
            required
        >
      </div>

      <label class="sr-only" for="contact-message">
        {{ t('contact.contact-form.message') }}
      </label>
      <textarea
          id="contact-message"
          v-model="form.message"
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

<script lang="ts">
import { defineComponent, reactive } from 'vue';
import { useI18n } from 'vue-i18n';
import { IonIcon } from '@ionic/vue';
import { paperPlaneOutline } from 'ionicons/icons';
import { contactEmail } from '@/content/profile/contact';

export default defineComponent({
  name: 'ContactForm',
  components: {
    IonIcon
  },
  setup() {
    const { t } = useI18n();
    const form = reactive({
      fullName: '',
      email: '',
      message: ''
    });

    const submitForm = () => {
      const subject = encodeURIComponent(`Portfolio contact from ${form.fullName}`);
      const body = encodeURIComponent(`${form.message}\n\n${form.fullName}\n${form.email}`);
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    };

    return {
      t,
      paperPlaneOutline,
      form,
      submitForm
    };
  }
});
</script>

<style scoped>
/* .\src\features\contact\components\ContactForm.vue */
.contact-form {
  margin-top: 30px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.svg-icon {
  stroke: none; /* Si no necesitas contorno */
  fill: var(--white-1) !important; /* Forzar el color blanco */
  width: 20px;
  height: 20px;
  transition: fill var(--transition-1);
}

.social-link:hover .social-icon {
  stroke: var(--white-1);
}

.form-title {
  margin-bottom: 20px;
  text-align: center;
  color: var(--white-2);
}

.form {
  display: grid;
  gap: 15px;
}

.input-wrapper {
  display: grid;
  grid-template-columns: 1fr;
  gap: 15px;
}

@media (min-width: 580px) {
  .input-wrapper {
    grid-template-columns: 1fr 1fr;
  }
}

.form-input {
  padding: 13px 20px;
  border: 1px solid var(--jet); /* Borde azul */
  border-radius: 14px;
  font-size: var(--fs-6);
  font-weight: var(--fw-300);
  color: var(--light-gray); /* Texto gris al escribir */
  background: transparent; /* Fondo transparente */
  outline: none;
  transition: var(--transition-1);
}

.form-input::placeholder {
  color: var(--light-gray-70); /* Placeholder gris claro */
}

.form-input:focus {
  border-color: var(--orange-yellow-crayola); /* Borde azul mÃ¡s intenso al enfocar */
  color: var(--white-2); /* Texto blanco/azul al escribir */
}

textarea.form-input {
  min-height: 120px;
  height: 120px;
  max-height: 200px;
  resize: vertical;
}

.form-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 13px 20px;
  color: var(--orange-yellow-crayola); /* Color para texto e Ã­cono */
  border: 1px solid var(--orange-yellow-crayola);
  border-radius: 14px;
  font-size: var(--fs-6);
  font-weight: var(--fw-300);
  background: transparent;
  transition: var(--transition-1);
  margin-inline: auto;
  cursor: pointer;
}

.form-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  border-color: var(--light-gray-70);
  color: var(--light-gray-70); /* Color para texto e Ã­cono cuando estÃ¡ deshabilitado */
}

.form-btn:not(:disabled):hover {
  background-color: var(--orange-yellow-crayola);
  color: var(--eerie-black-1); /* Color para texto e Ã­cono en hover */
}

/* Asegurar que el span tambiÃ©n herede el color correctamente */
.form-btn span {
  color: inherit;
}
</style>

