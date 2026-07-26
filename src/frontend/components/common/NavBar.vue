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
import { navigationItems } from '@/backend/app/navigation';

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

