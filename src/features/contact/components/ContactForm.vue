<template>
  <section class="contact-form">
    <h3 class="ui-section-title form-title">{{ t('contact.contact-form.title') }}</h3>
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

      <button class="ui-btn ui-btn--primary form-btn" type="submit" :disabled="isSubmitting">
        <Send aria-hidden="true" />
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
import { Send } from 'lucide-vue-next';
import { contactFormEndpoint } from '@/content/profile/contact';

type SubmitStatus = 'idle' | 'success' | 'error';

export default defineComponent({
  name: 'ContactForm',
  components: {
    Send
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
.form {
  display: grid;
  gap: 0.875rem;
}

.input-wrapper {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.875rem;
}

@media (min-width: 640px) {
  .input-wrapper {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.form-input {
  padding: 0.85rem 1rem;
  color: var(--color-text);
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  outline: none;
  transition: border-color var(--transition-1), box-shadow var(--transition-1), background-color var(--transition-1);
}

.form-input::placeholder {
  color: var(--color-text-subtle);
}

.form-input:hover {
  border-color: var(--color-border-strong);
}

.form-input:focus {
  background: var(--color-surface);
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--color-accent-ring);
}

textarea.form-input {
  min-height: 9rem;
  resize: vertical;
}

.form-btn {
  justify-self: end;
}

@media (max-width: 479px) {
  .form-btn {
    justify-self: stretch;
  }
}

.form-status {
  font-size: var(--text-sm);
}

.form-status--success {
  color: var(--color-success);
}

.form-status--error {
  color: var(--color-danger);
}
</style>
