import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en.json'
import ms from './ms.json'

export type SupportedLanguage = 'en' | 'ms'

const STORAGE_KEY = 'baiti.lang'

function readSavedLanguage(): SupportedLanguage {
  if (typeof window === 'undefined') return 'en'
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'ms' ? 'ms' : 'en'
  } catch {
    return 'en'
  }
}

export function persistLanguage(lang: SupportedLanguage) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  }
}

const initialLanguage = readSavedLanguage()
if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLanguage
}

i18next.on('languageChanged', (lng) => {
  const normalized: SupportedLanguage = lng?.startsWith('ms') ? 'ms' : 'en'
  if (typeof document !== 'undefined') {
    document.documentElement.lang = normalized
  }
})

void i18next.use(initReactI18next).init({
  lng: initialLanguage,
  fallbackLng: 'en',
  supportedLngs: ['en', 'ms'],
  resources: {
    en: { translation: en },
    ms: { translation: ms },
  },
  interpolation: { escapeValue: false },
})
