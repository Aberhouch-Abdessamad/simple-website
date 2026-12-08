import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import { company } from '../../content/company'
import type { IndustryKey, SolutionKey } from '../../content/types'
import { useI18n } from '../../i18n/useI18n'
import { Placeholder } from '../ui/Status'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'

const SOLUTIONS: [SolutionKey, string][] = [
  ['fire', ROUTES.fire],
  ['microwave', ROUTES.microwave],
  ['leak', ROUTES.leak],
]
const INDUSTRY_KEYS: IndustryKey[] = ['water', 'fireSafety', 'industrial', 'telecom', 'engineering']

export function Footer() {
  const { t, lang } = useI18n()
  const c = t.common
  const year = new Date().getFullYear()

  const linkCls = 'text-sm text-white/60 transition-colors hover:text-white'

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" aria-hidden />
      <div className="container-x relative pt-20 pb-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">{c.brand.shortDescription}</p>
            <p className="mt-6 text-xs font-semibold tracking-[0.24em] text-accent uppercase">{c.brand.statement}</p>
          </div>

          <nav aria-label={c.footer.navigation} className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h2 className="tech-label mb-5">{c.footer.navigation}</h2>
              <ul className="space-y-3">
                <li><Link className={linkCls} to={ROUTES.home}>{c.nav.home}</Link></li>
                <li><Link className={linkCls} to={ROUTES.solutions}>{c.nav.solutions}</Link></li>
                <li><Link className={linkCls} to={ROUTES.industries}>{c.nav.industries}</Link></li>
                <li><Link className={linkCls} to={ROUTES.about}>{c.nav.about}</Link></li>
                <li><Link className={linkCls} to={ROUTES.contact}>{c.nav.contact}</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="tech-label mb-5">{c.footer.solutions}</h2>
              <ul className="space-y-3">
                {SOLUTIONS.map(([key, to]) => (
                  <li key={key}>
                    <Link className={linkCls} to={to}>{c.solutions[key].name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="tech-label mb-5">{c.footer.industries}</h2>
              <ul className="space-y-3">
                {INDUSTRY_KEYS.map((key) => (
                  <li key={key}>
                    <Link className={linkCls} to={`${ROUTES.industries}#${key}`}>{c.industries[key]}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="tech-label mb-5">{c.footer.contact}</h2>
              <ul className="space-y-3 text-sm text-white/60">
                <li>{company.address ?? <Placeholder label={c.contactInfo.address} />}</li>
                <li>
                  {company.email ? (
                    <a className={linkCls} href={`mailto:${company.email}`}>{company.email}</a>
                  ) : (
                    <Placeholder label={c.contactInfo.email} />
                  )}
                </li>
                <li>
                  {company.phone ? (
                    <a className={linkCls} href={`tel:${company.phone.replace(/\s+/g, '')}`}>{company.phone}</a>
                  ) : (
                    <Placeholder label={c.contactInfo.phone} />
                  )}
                </li>
              </ul>
              <h2 className="tech-label mt-8 mb-4">{c.footer.social}</h2>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {company.social.map((s) =>
                  s.url ? (
                    <li key={s.name}>
                      <a className={`${linkCls} inline-flex items-center gap-1`} href={s.url} target="_blank" rel="noopener noreferrer">
                        {s.name}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </a>
                    </li>
                  ) : (
                    <li key={s.name} className="text-sm text-white/35" title={c.status.placeholder}>
                      {s.name} <span className="text-[10px] tracking-wider uppercase">· {c.status.placeholder}</span>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-20 select-none overflow-hidden" aria-hidden>
          <p className="text-[clamp(4rem,17vw,16rem)] leading-[0.8] font-extrabold tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgb(88_184_210/0.25)]">
            SAFECORE
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} SAFECORE. {c.footer.rights} <span className="block md:inline md:pl-2">{c.footer.validationNote}</span>
          </p>
          <div className="flex items-center gap-8">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 tracking-[0.2em] uppercase transition-colors hover:text-white"
              lang={lang}
            >
              {c.actions.backToTop}
              <ArrowUp className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
