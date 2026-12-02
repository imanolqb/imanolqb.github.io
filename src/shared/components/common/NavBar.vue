<template>
  <nav class="navbar">
    <ul class="navbar-list">
      <li
        v-for="item in navItems"
        :key="item.id"
        class="navbar-item"
      >
        <router-link
          :to="{ name: item.route }"
          class="navbar-link"
          active-class="active"
          exact-active-class="active"
        >
          {{ t(`navbar.${item.id}`) }}
        </router-link>
      </li>
    </ul>
  </nav>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import { navigationItems } from '@/content/app/navigation';

export default defineComponent({
  name: 'NavBar',
  setup() {
    const { t } = useI18n();

    return {
      t,
      navItems: navigationItems
    };
  }
});
</script>

<style scoped>
/* .\src\shared\components\common\NavBar.vue */
:global(:root) {
  --navbar-height: 60px;
}

.navbar {
  height: var(--navbar-height);
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background: var(--color-surface-glass);
  backdrop-filter: blur(16px);
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--md-sys-shape-corner-large) var(--md-sys-shape-corner-large) 0 0;
  box-shadow: var(--md-sys-elevation-2);
  z-index: 5;
}

.navbar-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  padding: 0 10px;
}

.navbar-link {
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--fs-8);
  padding: 18px 10px;
  transition: background-color var(--transition-1), color var(--transition-1), font-weight var(--transition-1);
  border: none;
  background: none;
  border-radius: var(--md-sys-shape-corner-full);
  cursor: pointer;
  position: relative;
}

.navbar-link.active {
  color: var(--md-sys-color-on-surface) !important;
  background: transparent;
  font-weight: var(--fw-600);
}

.navbar-link.active::after {
  content: '';
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 22px;
  height: 3px;
  background-color: var(--md-sys-color-tertiary);
  border-radius: var(--md-sys-shape-corner-full);
}

.navbar-link:hover,
.navbar-link:focus-visible {
  color: var(--md-sys-color-primary);
  background-color: var(--color-accent-soft);
}

.navbar-link:focus-visible {
  outline: 2px solid var(--md-sys-color-primary);
  outline-offset: 4px;
}

@media (min-width: 580px) {
  .navbar {
    border-radius: var(--md-sys-shape-corner-extra-large) var(--md-sys-shape-corner-extra-large) 0 0;
  }

  .navbar-list {
    gap: 20px;
  }

  .navbar-link {
    --fs-8: 14px;
  }
}

@media (min-width: 1024px) {
  .navbar {
    position: absolute;
    bottom: auto;
    top: 0;
    left: auto;
    right: 0;
    width: max-content;
    border-radius: 0 var(--md-sys-shape-corner-extra-large);
    padding: 0 20px;
    box-shadow: var(--md-sys-elevation-1);
  }

  .navbar-list {
    gap: 30px;
    padding: 0 20px;
  }

  .navbar-link {
    font-weight: var(--fw-500);
  }
}
</style>

