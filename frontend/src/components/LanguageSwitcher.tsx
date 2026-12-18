import { useTranslation } from 'react-i18next'
import { persistLanguage, type SupportedLanguage } from '../i18n'

/** Compact accessible EN / BM language toggle persisting selection across reloads. */
export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const current: SupportedLanguage = i18n.language?.startsWith('ms') ? 'ms' : 'en'
  const next: SupportedLanguage = current === 'ms' ? 'en' : 'ms'

  function handleToggle() {
    persistLanguage(next)
    void i18n.changeLanguage(next)
  }

  return (
    <button
      type="button"
      className="secondary bt-lang-btn"
      aria-label={t(next === 'ms' ? 'language.switchToMs' : 'language.switchToEn')}
      onClick={handleToggle}
    >
      <span className="bt-lang-badge">{t(`language.${current}`)}</span>
      <span aria-hidden="true">/</span>
      <span className="muted">{t(`language.${next}`)}</span>
    </button>
  )
}
