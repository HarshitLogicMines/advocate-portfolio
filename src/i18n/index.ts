import { createI18n } from 'vue-i18n'

export const SUPPORTED_LOCALES = ['hi', 'en'] as const
export type SupportedLocale = typeof SUPPORTED_LOCALES[number]

const STORAGE_KEY = 'advocate-portfolio-locale'
const DEFAULT_LOCALE: SupportedLocale = 'hi'

const loaders: Record<SupportedLocale, () => Promise<{ default: Record<string, unknown> }>> = {
  hi: () => import('./locales/hi.json'),
  en: () => import('./locales/en.json'),
}

const loadedLocales = new Set<SupportedLocale>()

export const i18n = createI18n({
  legacy: false,
  locale: DEFAULT_LOCALE,
  fallbackLocale: DEFAULT_LOCALE,
  messages: {},
})

export function getInitialLocale (): SupportedLocale {
  if (typeof window === 'undefined') return DEFAULT_LOCALE

  const savedLocale = window.localStorage.getItem(STORAGE_KEY)
  return isSupportedLocale(savedLocale) ? savedLocale : DEFAULT_LOCALE
}

export async function setLocale (locale: SupportedLocale) {
  await loadLocaleMessages(locale)

  i18n.global.locale.value = locale
  document.documentElement.lang = locale
  window.localStorage.setItem(STORAGE_KEY, locale)
}

export async function loadLocaleMessages (locale: SupportedLocale) {
  if (loadedLocales.has(locale)) return

  const messages = await loaders[locale]()
  i18n.global.setLocaleMessage(locale, messages.default)
  loadedLocales.add(locale)
}

function isSupportedLocale (locale: string | null): locale is SupportedLocale {
  return SUPPORTED_LOCALES.includes(locale as SupportedLocale)
}

export default i18n
