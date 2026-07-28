# Página personal

Proyecto personal construido con Vue 3, Vite, TypeScript, Pinia, Vue Router e Ionic Vue.

## Estructura

```text
src/
  main.ts                 # Entrada de Vite, monta la app Vue
  app/                    # Configuración de aplicación y layout de rutas
    App.vue               # Layout principal
    HomeView.vue          # Contenedor del router-view con nombre
    i18n.ts               # Configuración de vue-i18n
    router/               # Configuración de Vue Router
  assets/                 # Imágenes, iconos y traducciones estáticas
  content/                # Datos, configuración y lógica no acoplada a Vue
    about/                # Servicios y experiencia
    app/                  # Navegación y configuración de rutas
    i18n/                 # Idiomas disponibles y locale por defecto
    portfolio/            # Filtros y proyectos
    resume/               # Resolución del CV por idioma
  features/               # Pantallas y componentes agrupados por dominio
    about/
    contact/
    portfolio/
    resume/
    tfg/
  shared/                 # Piezas reutilizables entre features
    components/           # Componentes comunes y de layout
    composables/          # Composables compartidos
    styles/               # Capas CSS globales
    types/                # Tipos compartidos
```

La separación actual usa `content/` como capa de datos y configuración no acoplada a Vue. `features/` agrupa las pantallas por dominio, `shared/` contiene piezas reutilizables y `app/` concentra el arranque de la aplicación.

## Estilos

```text
src/shared/styles/
  main.css                # Manifiesto de imports
  tokens.css              # Variables de diseño
  controls.css            # Controles globales pequeños
  reset.css               # Reset global
  base.css                # Estilos reutilizados base
  layout.css              # Layout principal, sidebar y navegación legacy
  features.css            # Bloques legacy por sección
  responsive.css          # Media queries legacy
```

Los estilos específicos de componentes y vistas viven en bloques `<style scoped>` dentro de sus archivos `.vue`.

## Arranque local

```sh
npm install
npm run dev
```

En Windows PowerShell, si `npm` queda bloqueado por la política de scripts, usa:

```powershell
npm.cmd run dev
```

## Build

```sh
npm run build
```

En PowerShell:

```powershell
npm.cmd run build
```

## Validación

```sh
npm run check
```

Actualmente `check` ejecuta el build de producción. Es el punto de entrada para ampliar después con typecheck, lint y tests sin cambiar el flujo de CI.

## Planning Poker

La ruta `#/planning-poker` funciona en dos modos:

- Sin variables de entorno: modo local con `localStorage`, útil para probar en una misma ventana/navegador.
- Con Supabase: modo online para que otras personas puedan unirse desde otros dispositivos.

Para activar el modo online:

1. Crea un proyecto en Supabase.
2. Ejecuta el SQL de `supabase/planning-poker.sql` en el SQL Editor de Supabase.
3. Crea un archivo `.env` basado en `.env.example`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

4. Reinicia el servidor de desarrollo.

## Deploy

El despliegue se realiza con GitHub Actions desde la rama configurada en `.github/workflows/deploy.yml`. El workflow instala dependencias, ejecuta `npm run build` y publica el contenido generado en `dist/` mediante GitHub Pages.

La carpeta `docs/` no forma parte de la estrategia de publicación y está ignorada para evitar mantener builds generadas en el repositorio.
