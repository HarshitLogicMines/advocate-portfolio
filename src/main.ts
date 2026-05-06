/**
 * main.ts
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Composables
import { createApp } from 'vue'

// Plugins
import { getInitialLocale, setLocale } from '@/i18n'
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'

// Styles
import 'unfonts.css'

const app = createApp(App)

await setLocale(getInitialLocale())
registerPlugins(app)

app.mount('#app')
