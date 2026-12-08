import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import type { IndustryKey, SolutionKey } from '../../content/types'
import { useI18n } from '../../i18n/useI18n'
import { EASE } from '../../lib/motion'
import { Reveal } from '../ui/Reveal'
import { IndustryGlyph } from './diagrams'

const KEYS: IndustryKey[] = ['water', 'fireSafety', 'industrial', 'telecom', 'engineering']
const PATHS: Record<SolutionKey, string> = { fire: ROUTES.fire, microwave: ROUTES.microwave, leak: ROUTES.leak }

/** Homepage industries: selectable list with an animated detail panel. */
export function IndustryExplorer() {
  const { t } = useI18n()
  const [active, setActive] = useState<IndustryKey>('water')
  const item = t.industries.items[active]
  const labels = t.industries.labels

  return (
    <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <Reveal>
        <ul className="border-t border-white/12" role="tablist" aria-orientation="vertical">
          {KEYS.map((key, i) => {
            const on = key === active
            return (
              <li key={key} className="border-b border-white/12">
                <button
                  type="button"
                  role="tab"
                  id={`industry-tab-${key}`}
                  aria-selected={on}
                  aria-controls="industry-panel"
                  onClick={() => setActive(key)}
                  onMouseEnter={() => setActive(key)}
                  className="group flex w-full items-center gap-6 py-6 text-left"
                >
                  <span className="tech-label w-6">{String(i + 1).padStart(2, '0')}</span>
                  <span className={`flex-1 text-2xl font-bold tracking-tight transition-all duration-500 md:text-3xl ${on ? 'translate-x-2 text-white' : 'text-white/40 group-hover:text-white/70'}`}>
                    {t.industries.items[key].title}
                  </span>
                  <span className={`h-px bg-accent transition-all duration-500 ${on ? 'w-12' : 'w-0'}`} aria-hidden />
                </button>
              </li>
            )
          })}
        </ul>
      </Reveal>

      <div id="industry-panel" role="tabpanel" aria-labelledby={`industry-tab-${active}`} className="corner-marks relative min-h-[520px] overflow-hidden border border-white/10 bg-navy/60 p-8 md:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
          >
            <IndustryGlyph industry={active} className="absolute -top-6 -right-6 h-56 w-56 text-white/15" />
            <span className="tech-label">{item.tagline}</span>
            <h3 className="mt-4 max-w-md text-3xl font-bold">{item.title}</h3>
            <p className="mt-4 max-w-lg leading-relaxed text-white/65">{item.summary}</p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <h4 className="tech-label mb-3">{labels.challenges}</h4>
                <ul className="space-y-2 text-sm text-white/70">
                  {item.challenges.slice(0, 3).map((c) => (
                    <li key={c} className="flex gap-2">
                      <span className="mt-2 h-px w-3 shrink-0 bg-accent" aria-hidden />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="tech-label mb-3">{labels.applications}</h4>
                <ul className="space-y-2 text-sm text-white/70">
                  {item.applications.map((a) => (
                    <li key={a} className="flex gap-2">
                      <span className="mt-2 h-px w-3 shrink-0 bg-accent" aria-hidden />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6">
              <span className="tech-label">{labels.related}</span>
              {item.solutions.map((s) => (
                <Link key={s} to={PATHS[s]} className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-accent">
                  {t.common.solutions[s].name}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              ))}
              <Link to={`${ROUTES.industries}#${active}`} className="ml-auto text-xs font-semibold tracking-[0.16em] text-accent uppercase hover:text-white">
                {t.common.actions.learnMore}
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
