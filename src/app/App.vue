<template>
  <router-view />
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'App'
});
</script>

<style scoped>
/* .\src\app\App.vue */
:global(:root) {
  --navbar-height: 60px;
}
</style>
