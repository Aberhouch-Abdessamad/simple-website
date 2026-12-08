import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import type { SectionIntro, SolutionKey } from '../../content/types'
import { useI18n } from '../../i18n/useI18n'
import { Reveal, SectionHeader } from '../ui/Reveal'
import { Section } from '../ui/Section'

const PATHS: Record<SolutionKey, string> = { fire: ROUTES.fire, microwave: ROUTES.microwave, leak: ROUTES.leak }
const INDEX: Record<SolutionKey, string> = { fire: '01', microwave: '02', leak: '03' }

/** Large editorial links to the other solution pages. */
export function RelatedSolutions({ content, keys }: { content: SectionIntro; keys: SolutionKey[] }) {
  const { t } = useI18n()
  return (
    <Section tone="dark">
      <SectionHeader eyebrow={content.eyebrow} title={content.title} />
      <div className="mt-14 border-t border-white/12">
        {keys.map((key, i) => (
          <Reveal key={key} delay={i * 0.08}>
            <Link to={PATHS[key]} className="group relative flex items-center gap-6 overflow-hidden border-b border-white/12 py-10 md:gap-12 md:py-14">
              <span className="absolute inset-0 -z-0 origin-left scale-x-0 bg-deep/50 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" aria-hidden />
              <span className="tech-label relative">{INDEX[key]}</span>
              <span className="relative flex-1">
                <span className="block text-3xl font-extrabold tracking-tight transition-transform duration-700 group-hover:translate-x-3 md:text-5xl">
                  {t.common.solutions[key].name}
                </span>
                <span className="mt-3 block text-white/55">{t.common.solutions[key].short}</span>
              </span>
              <span className="relative flex h-14 w-14 shrink-0 items-center justify-center border border-white/20 transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                <ArrowUpRight className="h-6 w-6" aria-hidden />
                <span className="sr-only">{t.common.actions.exploreSolution}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
