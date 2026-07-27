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
            :disabled="isSubmitting"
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
            :disabled="isSubmitting"
            required
        >
      </div>

      <label class="sr-only" for="contact-subject">
        {{ t('contact.contact-form.subject') }}
      </label>
      <input
          id="contact-subject"
          v-model="form.subject"
          type="text"
          name="subject"
          class="form-input"
          :placeholder="t('contact.contact-form.subject')"
          :disabled="isSubmitting"
          required
      >

      <label class="sr-only" for="contact-message">
        {{ t('contact.contact-form.message') }}
      </label>
      <textarea
          id="contact-message"
          v-model="form.message"
          name="message"
          class="form-input"
          :placeholder="t('contact.contact-form.message')"
          :disabled="isSubmitting"
          required
      ></textarea>

      <button class="form-btn" type="submit" :disabled="isSubmitting">
        <ion-icon :icon="paperPlaneOutline" class="ion-icon"></ion-icon>
        <span>{{ isSubmitting ? t('contact.contact-form.sending') : t('contact.contact-form.send') }}</span>
      </button>

      <p
        v-if="statusMessage"
        class="form-status"
        :class="`form-status--${submitStatus}`"
        role="status"
        aria-live="polite"
      >
        {{ statusMessage }}
      </p>
    </form>
  </section>
</template>

<script lang="ts">
import { computed, defineComponent, reactive, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { IonIcon } from '@ionic/vue';
import { paperPlaneOutline } from 'ionicons/icons';
import { contactFormEndpoint } from '@/content/profile/contact';

type SubmitStatus = 'idle' | 'success' | 'error';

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
      subject: '',
      message: ''
    });
    const isSubmitting = ref(false);
    const submitStatus = ref<SubmitStatus>('idle');

    const statusMessage = computed(() => {
      if (submitStatus.value === 'success') {
        return t('contact.contact-form.success');
      }

      if (submitStatus.value === 'error') {
        return t('contact.contact-form.error');
      }

      return '';
    });

    const submitForm = async () => {
      isSubmitting.value = true;
      submitStatus.value = 'idle';

      try {
        const response = await fetch(contactFormEndpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            fullName: form.fullName,
            email: form.email,
            subject: form.subject,
            _subject: form.subject,
            message: form.message
          })
        });

        if (!response.ok) {
          throw new Error('Contact form submission failed');
        }

        form.fullName = '';
        form.email = '';
        form.subject = '';
        form.message = '';
        submitStatus.value = 'success';
      } catch {
        submitStatus.value = 'error';
      } finally {
        isSubmitting.value = false;
      }
    };

    return {
      t,
      paperPlaneOutline,
      form,
      isSubmitting,
      submitStatus,
      statusMessage,
      submitForm
    };
  }
});
</script>

<style scoped>
/* .\src\features\contact\components\ContactForm.vue */
.contact-form {
  margin-top: 0;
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
  stroke: none;
  fill: var(--md-sys-color-on-primary) !important;
  width: 20px;
  height: 20px;
  transition: fill var(--transition-1);
}

.social-link:hover .social-icon {
  stroke: var(--md-sys-color-on-tertiary);
}

.form-title {
  margin-bottom: 20px;
  text-align: center;
  color: var(--md-sys-color-on-surface);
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
  padding: 14px 18px;
  border: 1px solid var(--md-sys-color-outline);
  border-radius: var(--md-sys-shape-corner-small);
  font-size: var(--fs-6);
  font-weight: var(--fw-400);
  color: var(--md-sys-color-on-surface);
  background: var(--md-sys-color-surface-container);
  outline: none;
  transition: border-color var(--transition-1), box-shadow var(--transition-1), background-color var(--transition-1);
}

.form-input::placeholder {
  color: var(--light-gray-70);
}

.form-input:focus {
  border-color: var(--md-sys-color-primary);
  box-shadow: 0 0 0 3px rgba(154, 194, 201, 0.45);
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
  padding: 13px 22px;
  color: var(--md-sys-color-on-primary);
  border: 1px solid transparent;
  border-radius: var(--md-sys-shape-corner-full);
  font-size: var(--fs-6);
  font-weight: var(--fw-600);
  background: var(--md-sys-color-primary);
  box-shadow: var(--md-sys-elevation-1);
  transition: background-color var(--transition-1), box-shadow var(--transition-1), color var(--transition-1);
  margin-inline: auto;
  cursor: pointer;
}

.form-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  background: var(--md-sys-color-surface-container-high);
  color: var(--light-gray-70);
  box-shadow: none;
}

.form-btn:not(:disabled):hover {
  background-color: var(--md-sys-color-tertiary);
  color: var(--md-sys-color-on-tertiary);
  box-shadow: var(--md-sys-elevation-2);
}

.form-btn span {
  color: inherit;
}

.form-status {
  text-align: center;
  font-size: var(--fs-6);
  font-weight: var(--fw-400);
}

.form-status--success {
  color: var(--md-sys-color-primary);
}

.form-status--error {
  color: var(--bittersweet-shimmer);
}
</style>

