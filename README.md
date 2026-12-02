# Página personal

Página personal (presentación, currículum, portfolio y contacto) construida con Vue 3, Vite, TypeScript, Vue Router, Vue I18n y Pinia.

El Planning Poker que vivía aquí se ha movido a su propio repositorio, [Deckly](https://github.com/imanolqb/deckly), y aparece como proyecto en el Portfolio.

## Estructura

```text
src/
  main.ts                 # Entrada de Vite, monta Vue y registra plugins
  app/                    # Configuración de aplicación, rutas, SEO e i18n
    App.vue               # Root de la app
    HomeView.vue          # Layout de la página personal
    i18n.ts               # Configuración de vue-i18n
    router/               # Configuración de Vue Router
    seo.ts                # Metadatos por ruta
  assets/                 # Imágenes, iconos y recursos estáticos
  content/                # Datos tipados y contenido no acoplado a Vue
    about/
    app/
    i18n/
    portfolio/
    profile/
    resume/
  features/               # Pantallas y componentes agrupados por dominio
    about/
    contact/
    portfolio/
    resume/
    tfg/
  shared/                 # Piezas reutilizables entre features
    components/
    composables/
    styles/
    types/
```

`app/` concentra el arranque y configuración global. `content/` mantiene datos, textos y configuración tipada. `features/` agrupa cada funcionalidad por dominio. `shared/` contiene componentes, estilos y tipos reutilizables.

## Estilos

```text
src/shared/styles/
  main.css                # Manifiesto de estilos globales
  tokens.css              # Paleta, tokens Material Design y variables CSS
  controls.css            # Controles globales pequeños
  reset.css               # Reset global
  base.css                # Estilos base reutilizados
  layout.css              # Layout principal
  features.css            # Bloques compartidos de secciones
  responsive.css          # Media queries globales
```

La paleta principal del proyecto es:

- `#B9D8C2` Celadon
- `#9AC2C9` Light Blue
- `#8AA1B1` Cool Steel
- `#4A5043` Ebony
- `#FFCB47` Golden Pollen

Los estilos específicos de componentes y vistas viven en bloques `<style scoped>` dentro de sus archivos `.vue`.

## Arranque local

Instala dependencias:

```sh
npm install
```

Arranca Vite:

```sh
npm run dev
```

En Windows PowerShell, si `npm` queda bloqueado por la política de scripts, usa:

```powershell
npm.cmd run dev
```

## Validación y build

```sh
npm run check
npm run build
```

En PowerShell:

```powershell
npm.cmd run check
npm.cmd run build
```

Actualmente `check` ejecuta el build de producción. Es el punto de entrada para añadir después typecheck, lint o tests sin cambiar el flujo de CI.

## Contacto

El formulario de contacto envía los mensajes mediante Formspree. La URL del endpoint está centralizada en:

```text
src/content/profile/contact.ts
```

El formulario envía estos campos:

- Full Name
- Email Address
- Subject
- Your Message

## Deploy

El despliegue se hace con GitHub Pages mediante GitHub Actions. El workflow está en:

```text
.github/workflows/deploy.yml
```

Se ejecuta al hacer push a la rama `main`.

Flujo recomendado para subir cambios:

```powershell
npm.cmd run check
git status
git add -A
git commit -m "Describe el cambio"
git push origin main
```

Después del push, revisa la pestaña `Actions` en GitHub. Cuando el workflow termine en verde, GitHub Pages publicará el contenido generado desde `dist/`.

No subas builds generadas manualmente. Si después de ejecutar un build local aparecen cambios en `dist/`, descártalos antes del commit:

```powershell
git restore dist
```

La carpeta `docs/` no forma parte de la estrategia de publicación y está ignorada para evitar mantener builds generadas en el repositorio.
