/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Composables
import { createVuetify } from 'vuetify'
// Styles
import '@mdi/font/css/materialdesignicons.css'

import 'vuetify/styles'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'legalLight',
    themes: {
      legalLight: {
        dark: false,
        colors: {
          background: '#eceef7',
          surface: '#fffaf2',
          'surface-bright': '#ffffff',
          'surface-variant': '#ece3d5',
          primary: '#12313a',
          secondary: '#8f6d2d',
          accent: '#b78b3f',
          info: '#2d6670',
          success: '#356b4f',
          warning: '#b7791f',
          error: '#9a3412',
          'on-background': '#1b1b18',
          'on-surface': '#201d18',
          'on-primary': '#fff8ed',
        },
      },
      legalDark: {
        dark: true,
        colors: {
          background: '#101515',
          surface: '#171d1d',
          'surface-bright': '#222a2a',
          'surface-variant': '#2a302e',
          primary: '#d8c08b',
          secondary: '#9fb8b9',
          accent: '#c99b4a',
          info: '#8fbcc1',
          success: '#8db596',
          warning: '#d7aa57',
          error: '#ef9a7a',
          'on-background': '#f5efe4',
          'on-surface': '#f6efe5',
          'on-primary': '#151716',
        },
      },
    },
  },
})
