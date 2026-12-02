<template>
  <div class="personal-app">
    <div class="app-toolbar">
      <LanguageSelector />
      <ThemeToggle />
    </div>
    <main>
      <Sidebar />
      <div class="main-content">
        <NavBar />
        <div class="content-sections">
          <router-view name="content"></router-view>
        </div>
      </div>
    </main>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import LanguageSelector from '@/shared/components/common/LanguageSelector.vue';
import Sidebar from '@/shared/components/sidebar/Sidebar.vue';
import NavBar from '@/shared/components/common/NavBar.vue';
import ThemeToggle from '@/shared/components/common/ThemeToggle.vue';

export default defineComponent({
  name: 'HomeView',
  components: {
    LanguageSelector,
    Sidebar,
    NavBar,
    ThemeToggle
  }
});
</script>

<style scoped>
/* .\src\app\HomeView.vue */
.personal-app {
  display: flow-root;
  min-height: 100vh;
  padding-top: 20px;
  color: var(--color-text);
}

.app-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding-inline: 15px;
}

.app-toolbar :deep(.language-selector) {
  margin: 0;
}

main {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 15px;
  max-width: 1200px;
  margin: 0 auto;
}

.main-content {
  flex: 1;
  margin-bottom: var(--navbar-height);
}

.content-sections {
  flex-grow: 1;
}

@media (min-width: 1250px) {
  main {
    flex-direction: row;
    align-items: flex-start;
    padding: 60px 25px;
  }

  .main-content {
    flex: 1;
  }
}
</style>
