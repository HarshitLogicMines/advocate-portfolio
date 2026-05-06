/**
 * plugins/index.ts
 *
 * Automatically included in `./src/main.ts`
 */

// Types
import type { App } from 'vue'

// Plugins
import i18n from '@/i18n'
import vuetify from './vuetify'

export function registerPlugins (app: App) {
  app.use(i18n)
  app.use(vuetify)
}
