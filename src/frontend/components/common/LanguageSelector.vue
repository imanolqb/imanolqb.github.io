<template>
  <div class="language-selector">
    <button
      v-for="lang in languages"
      :key="lang.code"
      class="lang-btn"
      :class="{ active: isActive(lang.code) }"
      @click="changeLanguage(lang.code)"
    >
      <img :src="lang.flag" :alt="lang.name" class="flag-icon">
      {{ lang.name }}
    </button>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import { languageOptions, type AppLocale } from '@/backend/i18n/locales';

export default defineComponent({
  name: 'LanguageSelector',
  setup() {
    const { locale } = useI18n();

    const isActive = (langCode: AppLocale) => locale.value === langCode;

    const changeLanguage = (newLang: AppLocale) => {
      locale.value = newLang;
      localStorage.setItem('user-lang', newLang);
    };

    return {
      languages: languageOptions,
      isActive,
      changeLanguage
    };
  }
});
</script>

