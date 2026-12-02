<template>
  <button
    type="button"
    class="theme-toggle"
    :aria-label="label"
    :title="label"
    :aria-pressed="theme === 'light'"
    @click="toggleTheme"
  >
    <Transition name="theme-icon" mode="out-in">
      <Sun v-if="theme === 'dark'" key="sun" class="theme-toggle__icon" aria-hidden="true" />
      <Moon v-else key="moon" class="theme-toggle__icon" aria-hidden="true" />
    </Transition>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { Moon, Sun } from 'lucide-vue-next';
import { useTheme } from '@/shared/composables/useTheme';

defineOptions({ name: 'ThemeToggle' });

const { t } = useI18n();
const { theme, toggleTheme } = useTheme();

const label = computed(() =>
  t(theme.value === 'dark' ? 'theme.switch_to_light' : 'theme.switch_to_dark')
);
</script>

<style scoped>
.theme-toggle {
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  color: var(--color-text);
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition:
    background-color var(--transition-1),
    border-color var(--transition-1),
    color var(--transition-1),
    transform var(--transition-1);
}

.theme-toggle:hover {
  color: var(--color-accent);
  border-color: var(--color-accent-ring);
  background: var(--color-accent-soft);
}

.theme-toggle:active {
  transform: scale(0.94);
}

.theme-toggle__icon {
  width: 18px;
  height: 18px;
}

.theme-icon-enter-active,
.theme-icon-leave-active {
  transition: opacity var(--dur-fast) var(--ease-out), transform var(--dur-base) var(--ease-out);
}

.theme-icon-enter-from {
  opacity: 0;
  transform: rotate(-90deg) scale(0.6);
}

.theme-icon-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.6);
}
</style>
