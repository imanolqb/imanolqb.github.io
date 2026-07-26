<template>
  <div class="app">
    <LanguageSelector />
    <main>
      <Sidebar />
      <div class="main-content">
        <NavBar />
        <router-view />
      </div>
    </main>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import LanguageSelector from '@/frontend/components/common/LanguageSelector.vue';
import Sidebar from '@/frontend/components/sidebar/Sidebar.vue';
import NavBar from '@/frontend/components/common/NavBar.vue';

export default defineComponent({
  name: 'App',
  components: {
    LanguageSelector,
    Sidebar,
    NavBar
  }
});
</script>

