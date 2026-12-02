import { copyFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig, type PluginOption } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import { childRoutes } from './src/content/app/navigation'

// GitHub Pages no reescribe rutas: sin esto, abrir /about directamente daría 404.
// Copiamos index.html a 404.html (fallback para cualquier ruta, p. ej. /planning-poker/ABC)
// y a <ruta>.html para las rutas principales, que así responden con 200 y sin barra final
// (GitHub Pages sirve /about desde about.html; una carpeta about/ redirigiría a /about/).
function githubPagesSpaFallback(): PluginOption {
  let outDir = 'dist'
  return {
    name: 'github-pages-spa-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const index = join(outDir, 'index.html')
      copyFileSync(index, join(outDir, '404.html'))
      const paths = [...childRoutes.map((route) => route.path), '/planning-poker']
      for (const path of paths) {
        copyFileSync(index, join(outDir, `${path.slice(1)}.html`))
      }
    }
  }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const plugins: PluginOption[] = [
    vue(),
    vueJsx(),
    githubPagesSpaFallback(),
  ];

  if (command === 'serve') {
    plugins.push(vueDevTools());
  }

  return {
    base: '/',
    plugins,
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      },
    },
  };
})
