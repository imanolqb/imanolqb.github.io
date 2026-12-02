import { readonly, ref } from 'vue';

export type Theme = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'theme';
const DEFAULT_THEME: Theme = 'dark';

function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === 'light') {
    root.setAttribute('data-theme', 'light');
  } else {
    root.removeAttribute('data-theme');
  }

  const themeColor = getComputedStyle(root).getPropertyValue('--color-bg').trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor);
}

// Estado compartido por toda la app: el tema es global.
const theme = ref<Theme>(readStoredTheme());

export function useTheme() {
  const setTheme = (next: Theme) => {
    theme.value = next;
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Sin almacenamiento (modo privado): el tema dura lo que la pestaña.
    }
  };

  const toggleTheme = () => setTheme(theme.value === 'dark' ? 'light' : 'dark');

  return {
    theme: readonly(theme),
    setTheme,
    toggleTheme
  };
}

export function initTheme() {
  applyTheme(theme.value);
}
