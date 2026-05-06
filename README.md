# Advocate Portfolio

Hindi single-page portfolio website for a senior lawyer, built with Vue 3, Vite, TypeScript, and Vuetify.

## Stack

- Vue 3 + Vite
- Vuetify 4
- TypeScript
- npm only

## Setup With npm

To create this project from scratch:

```bash
npm create vite@latest advocate-portfolio -- --template vue-ts
cd advocate-portfolio
npm install
npm install vuetify
npm install vue-i18n
```

For this existing workspace:

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

- `src/main.ts` - application entry
- `src/App.vue` - root shell
- `src/components/Home.vue` - complete SPA portfolio
- `src/i18n/index.ts` - Vue I18n setup, lazy locale loading, and persistence
- `src/i18n/locales/hi.json` - Hindi translations
- `src/i18n/locales/en.json` - English translations
- `src/plugins/vuetify.ts` - Vuetify registration and light/dark legal themes
