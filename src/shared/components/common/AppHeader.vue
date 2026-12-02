<template>
  <header class="app-header">
    <div class="ui-container app-header__inner">
      <router-link :to="{ name: 'about' }" class="brand" :aria-label="t('header.home')">
        <span class="brand__mark" aria-hidden="true">IQ</span>
        <span class="brand__name">Imanol Quintero</span>
      </router-link>

      <NavBar variant="header" class="app-header__nav" />

      <div class="app-header__actions">
        <LanguageSelector />
        <ThemeToggle />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import LanguageSelector from '@/shared/components/common/LanguageSelector.vue';
import NavBar from '@/shared/components/common/NavBar.vue';
import ThemeToggle from '@/shared/components/common/ThemeToggle.vue';

defineOptions({ name: 'AppHeader' });

const { t } = useI18n();
</script>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 20;
  height: var(--header-height);
  background: var(--color-surface-glass);
  border-bottom: 1px solid var(--color-border);
  backdrop-filter: saturate(160%) blur(14px);
  -webkit-backdrop-filter: saturate(160%) blur(14px);
}

.app-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  height: 100%;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  min-width: 0;
  border-radius: var(--radius-md);
}

.brand__mark {
  display: inline-grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  color: var(--color-on-accent);
  background: var(--color-accent);
  border-radius: var(--radius-md);
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: var(--fw-700);
  letter-spacing: -0.02em;
  transition: transform var(--transition-1);
}

.brand:hover .brand__mark {
  transform: rotate(-6deg) scale(1.04);
}

.brand__name {
  display: none;
  font-family: var(--font-display);
  font-weight: var(--fw-600);
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.app-header__nav {
  display: none;
}

.app-header__actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

@media (min-width: 480px) {
  .brand__name {
    display: inline;
  }
}

@media (min-width: 768px) {
  .app-header__nav {
    display: block;
  }

  .brand__name {
    display: none;
  }
}

@media (min-width: 1100px) {
  .brand__name {
    display: inline;
  }
}
</style>
