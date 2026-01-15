# Simple Vercel App

Una aplicación React simple con Webpack, lista para ser desplegada en Vercel.

## 🚀 Características

- ⚛️ React 18 con TypeScript
- 📦 Webpack 5 configurado
- 🎨 Diseño moderno y responsive
- 🧭 React Router para navegación
- 🚀 Lista para deployment en Vercel

## 📋 Requisitos

- Node.js 16+ 
- npm o yarn

## 🛠️ Instalación

1. Instala las dependencias:

```bash
npm install
```

## 🏃 Desarrollo

Para ejecutar la aplicación en modo desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🏗️ Build

Para crear el build de producción:

```bash
npm run build
```

El build se generará en la carpeta `dist/`

## 🚀 Deployment en Vercel

### Opción 1: Vercel CLI

1. Instala Vercel CLI globalmente:
```bash
npm i -g vercel
```

2. Desde la raíz del proyecto, ejecuta:
```bash
vercel
```

3. Sigue las instrucciones en la terminal.

### Opción 2: GitHub Integration

1. Sube tu código a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Importa tu repositorio
4. Vercel detectará automáticamente la configuración y desplegará tu app

### Configuración

El archivo `vercel.json` ya está configurado con:
- Build command: `npm run build`
- Output directory: `dist`
- Rewrites para React Router (SPA)

## 📁 Estructura del Proyecto

```
simple_vercel/
├── src/
│   ├── components/
│   │   └── layout/
│   │       ├── Navbar.tsx
│   │       └── Navbar.css
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   └── Page.css
│   ├── App.tsx
│   ├── index.tsx
│   ├── index.html
│   └── index.css
├── dist/              # Build output (generado)
├── webpack.config.js
├── tsconfig.json
├── vercel.json
└── package.json
```

## 📝 Páginas

- **Home** (`/`): Página de inicio con información sobre la app
- **About** (`/about`): Página acerca de con características del proyecto

## 🎨 Personalización

Puedes personalizar fácilmente:
- Colores y estilos en los archivos CSS
- Contenido de las páginas en `src/pages/`
- Configuración de Webpack en `webpack.config.js`

## 📄 Licencia

MIT
