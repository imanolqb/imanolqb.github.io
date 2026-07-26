# Página personal

Proyecto personal construido con Vue 3, Vite, TypeScript, Pinia, Vue Router e Ionic Vue.

## Estructura

```text
src/
  main.ts                 # Entrada de Vite, monta la app Vue
  assets/                 # Imágenes, iconos y traducciones estáticas
  backend/                # Lógica TypeScript y datos no acoplados a Vue
    about/                # Servicios y experiencia
    app/                  # Navegación y configuración de rutas
    i18n/                 # Idiomas disponibles y locale por defecto
    portfolio/            # Filtros y proyectos
    resume/               # Resolución del CV por idioma
  frontend/               # Capa Vue
    App.vue               # Layout principal
    components/           # Componentes visuales
    router/               # Configuración de Vue Router
    stores/               # Stores de Pinia
    styles/main.css       # Único CSS global de la aplicación
    views/                # Vistas renderizadas por ruta
```

La separación actual usa `backend/` como capa de lógica, datos y configuración TypeScript. `frontend/` queda centrado en Vue: vistas, componentes, router, stores y estilos.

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
