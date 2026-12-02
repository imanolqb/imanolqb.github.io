<template>
  <div class="lang-switch" role="group" :aria-label="t('header.language')">
    <button
      v-for="lang in languages"
      :key="lang.code"
      type="button"
      class="lang-switch__btn"
      :class="{ 'is-active': locale === lang.code }"
      :aria-pressed="locale === lang.code"
      :lang="lang.code"
      :title="lang.name"
      @click="changeLanguage(lang.code)"
    >
      <span aria-hidden="true">{{ lang.short }}</span>
      <span class="sr-only">{{ lang.name }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { languageOptions, type AppLocale } from '@/content/i18n/locales';

defineOptions({ name: 'LanguageSelector' });

const { t, locale } = useI18n();
const languages = languageOptions;

function changeLanguage(newLang: AppLocale) {
  locale.value = newLang;
  try {
    localStorage.setItem('user-lang', newLang);
  } catch {
    // Sin almacenamiento: el idioma dura lo que la pestaña.
  }
}
</script>

<style scoped>
.lang-switch {
  display: inline-flex;
  padding: 0.2rem;
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
}

.lang-switch__btn {
  min-width: 2.25rem;
  padding: 0.35rem 0.55rem;
  color: var(--color-text-muted);
  font-size: var(--text-xs);
  font-weight: var(--fw-600);
  letter-spacing: 0.04em;
  border-radius: var(--radius-full);
  transition: color var(--transition-1), background-color var(--transition-1), transform var(--transition-1);
}

.lang-switch__btn:hover {
  color: var(--color-text);
}

.lang-switch__btn:active {
  transform: scale(0.94);
}

.lang-switch__btn.is-active {
  color: var(--color-text);
  background: var(--color-surface-3);
  box-shadow: var(--shadow-sm);
}
</style>
