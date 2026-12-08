import { LANGS } from '../../i18n/I18nProvider'
import { useI18n } from '../../i18n/useI18n'

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useI18n()
  return (
    <div role="group" aria-label={t.common.nav.language} className={`flex items-center text-[11px] font-semibold tracking-[0.2em] ${className}`}>
      {LANGS.map((l, i) => (
        <span key={l.code} className="flex items-center">
          {i > 0 && <span className="mx-2 h-3 w-px bg-white/25" aria-hidden />}
          <button
            type="button"
            lang={l.code}
            onClick={() => setLang(l.code)}
            aria-pressed={lang === l.code}
            aria-label={l.name}
            className={`py-2 transition-colors ${lang === l.code ? 'text-accent' : 'text-white/55 hover:text-white'}`}
          >
            {l.label}
          </button>
        </span>
      ))}
    </div>
  )
}
