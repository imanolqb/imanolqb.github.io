<template>
  <nav :class="['navbar', `navbar--${variant}`]" :aria-label="t('navbar.label')">
    <ul class="navbar__list">
      <li v-for="item in navItems" :key="item.id">
        <router-link
          :to="{ name: item.route }"
          class="navbar__link"
          active-class="is-active"
        >
          <component :is="icons[item.id]" class="navbar__icon" aria-hidden="true" />
          <span>{{ t(`navbar.${item.id}`) }}</span>
        </router-link>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import type { Component } from 'vue';
import { useI18n } from 'vue-i18n';
import { FileText, FolderGit2, Mail, User } from 'lucide-vue-next';
import { navigationItems, type NavigationRouteName } from '@/content/app/navigation';

defineOptions({ name: 'NavBar' });

withDefaults(defineProps<{ variant?: 'header' | 'bottom' }>(), {
  variant: 'header'
});

const { t } = useI18n();
const navItems = navigationItems;

const icons: Record<NavigationRouteName, Component> = {
  about: User,
  resume: FileText,
  portfolio: FolderGit2,
  contact: Mail
};
</script>

<style scoped>
.navbar__list {
  display: flex;
  align-items: center;
}

.navbar__link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  font-weight: var(--fw-500);
  transition: color var(--transition-1), background-color var(--transition-1), transform var(--transition-1);
}

.navbar__link:hover {
  color: var(--color-text);
}

.navbar__link.is-active {
  color: var(--color-accent);
}

.navbar__icon {
  width: 1.1rem;
  height: 1.1rem;
}

/* Cabecera (tablet y escritorio): pestañas tipo píldora */
.navbar--header .navbar__list {
  gap: 0.25rem;
  padding: 0.25rem;
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
}

.navbar--header .navbar__link {
  padding: 0.5rem 0.95rem;
  border-radius: var(--radius-full);
}

.navbar--header .navbar__icon {
  display: none;
}

.navbar--header .navbar__link:hover {
  background: var(--color-surface-3);
}

.navbar--header .navbar__link.is-active {
  color: var(--color-on-accent);
  background: var(--color-accent);
  box-shadow: var(--shadow-sm);
}

.navbar--header .navbar__link:active {
  transform: scale(0.96);
}

/* Barra inferior (móvil): al alcance del pulgar */
.navbar--bottom {
  position: fixed;
  inset: auto 0 0 0;
  z-index: 20;
  padding: 0.375rem 0.5rem calc(0.375rem + env(safe-area-inset-bottom));
  background: var(--color-surface-glass);
  border-top: 1px solid var(--color-border);
  backdrop-filter: saturate(160%) blur(14px);
  -webkit-backdrop-filter: saturate(160%) blur(14px);
}

.navbar--bottom .navbar__list {
  justify-content: space-around;
  max-width: 480px;
  margin-inline: auto;
}

.navbar--bottom li {
  flex: 1;
}

.navbar--bottom .navbar__link {
  flex-direction: column;
  gap: 0.2rem;
  padding: 0.45rem 0.25rem;
  font-size: 0.6875rem;
  border-radius: var(--radius-md);
}

.navbar--bottom .navbar__icon {
  width: 1.3rem;
  height: 1.3rem;
  transition: transform var(--transition-1);
}

.navbar--bottom .navbar__link.is-active {
  background: var(--color-accent-soft);
}

.navbar--bottom .navbar__link:active .navbar__icon {
  transform: scale(0.88);
}
</style>
