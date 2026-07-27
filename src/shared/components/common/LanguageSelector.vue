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
import { languageOptions, type AppLocale } from '@/content/i18n/locales';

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

<style scoped>
/* .\src\shared\components\common\LanguageSelector.vue */
.language-selector {
  display: flex;
  justify-content: center;
  margin: 0 0 20px;
  gap: 10px;
}

.lang-btn {
  display: flex;
  align-items: center;
  background: var(--md-sys-color-surface-container-low);
  color: var(--md-sys-color-on-surface-variant);
  border: none;
  padding: 10px 16px;
  border-radius: var(--md-sys-shape-corner-full);
  cursor: pointer;
  box-shadow: var(--md-sys-elevation-1);
  transition: background-color var(--transition-1), color var(--transition-1), box-shadow var(--transition-1);
  font-size: var(--fs-7);
}

.lang-btn:hover {
  background: var(--md-sys-color-primary-container);
  color: var(--md-sys-color-on-primary-container);
}

.lang-btn.active {
  background: var(--md-sys-color-primary);
  color: var(--md-sys-color-on-primary);
  font-weight: var(--fw-500);
  box-shadow: var(--md-sys-elevation-2);
}

.flag-icon {
  width: 20px;
  height: 20px;
  margin-right: 8px;
  border-radius: 4px;
}
</style>

