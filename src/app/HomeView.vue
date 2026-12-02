<template>
  <div class="app-shell">
    <a class="skip-link" href="#main-content">{{ t('a11y.skip_to_content') }}</a>

    <AppHeader />

    <div class="ui-container app-layout">
      <Sidebar class="app-sidebar" />

      <main id="main-content" class="app-main" tabindex="-1">
        <router-view v-slot="{ Component }" name="content">
          <Transition name="page" mode="out-in">
            <component :is="Component" />
          </Transition>
        </router-view>
      </main>
    </div>

    <NavBar variant="bottom" class="app-bottom-nav" />
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppHeader from '@/shared/components/common/AppHeader.vue';
import NavBar from '@/shared/components/common/NavBar.vue';
import Sidebar from '@/shared/components/sidebar/Sidebar.vue';

defineOptions({ name: 'HomeView' });

const { t } = useI18n();
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
  padding-bottom: calc(var(--bottom-nav-height) + env(safe-area-inset-bottom) + 1.5rem);
}

.app-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1rem, 2.5vw, 2rem);
  padding-top: clamp(1rem, 3vw, 2rem);
}

.app-main {
  min-width: 0;
  outline: none;
}

.skip-link {
  position: absolute;
  top: -100px;
  left: 1rem;
  z-index: 100;
  padding: 0.5rem 1rem;
  color: var(--color-on-accent);
  background: var(--color-accent);
  border-radius: var(--radius-md);
  font-weight: var(--fw-600);
}

.skip-link:focus {
  top: 0.75rem;
}

@media (min-width: 768px) {
  .app-shell {
    padding-bottom: 3rem;
  }

  .app-bottom-nav {
    display: none;
  }
}

@media (min-width: 1024px) {
  .app-layout {
    grid-template-columns: 300px minmax(0, 1fr);
    align-items: start;
  }

  .app-sidebar {
    position: sticky;
    top: calc(var(--header-height) + 1.5rem);
  }
}
</style>
