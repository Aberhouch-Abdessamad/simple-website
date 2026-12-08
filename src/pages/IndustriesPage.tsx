import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../config/routes'
import type { IndustryEntry, IndustryKey, SolutionKey } from '../content/types'
import { useI18n } from '../i18n/useI18n'
import { CtaBand } from '../components/sections/CtaBand'
import { IndustryGlyph } from '../components/sections/diagrams'
import { PageHero } from '../components/sections/PageHero'
import { BlueprintFallback } from '../components/three/BlueprintFallback'
import { SceneMount } from '../components/three/SceneMount'
import { HeroScene } from '../components/three/scenes'
import { MaskedText, Reveal } from '../components/ui/Reveal'
import { Seo } from '../components/ui/Seo'

const KEYS: IndustryKey[] = ['water', 'fireSafety', 'industrial', 'telecom', 'engineering']
const PATHS: Record<SolutionKey, string> = { fire: ROUTES.fire, microwave: ROUTES.microwave, leak: ROUTES.leak }

type Layout = 'glyph-left' | 'title-wide' | 'glyph-right'
const LAYOUTS: Layout[] = ['glyph-left', 'title-wide', 'glyph-right', 'title-wide', 'glyph-left']
const TONES = ['bg-mist text-navy', 'bg-ink text-white', 'bg-navy text-white', 'bg-white text-navy', 'bg-ink text-white']

function Lists({ item, light }: { item: IndustryEntry; light: boolean }) {
  const { t } = useI18n()
  const l = t.industries.labels
  const muted = light ? 'text-navy/70' : 'text-white/65'
  const border = light ? 'border-navy/15' : 'border-white/12'
  const accent = light ? 'bg-steel' : 'bg-accent'
  const cols: [string, string[]][] = [
    [l.challenges, item.challenges],
    [l.technologies, item.technologies],
    [l.applications, item.applications],
  ]
  return (
    <div className="grid gap-10 md:grid-cols-3">
      {cols.map(([label, list], i) => (
        <Reveal key={label} delay={i * 0.08} className={`border-t ${border} pt-6`}>
          <h3 className={`mb-5 text-[11px] font-bold tracking-[0.2em] uppercase ${light ? 'text-steel' : 'text-accent'}`}>{label}</h3>
          <ul className="space-y-3">
            {list.map((entry) => (
              <li key={entry} className={`flex gap-3 text-[15px] leading-snug ${muted}`}>
                <span className={`mt-2 h-px w-3 shrink-0 ${accent}`} aria-hidden />
                {entry}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  )
}

function Related({ item, light }: { item: IndustryEntry; light: boolean }) {
  const { t } = useI18n()
  return (
    <Reveal className="mt-14 flex flex-wrap items-center gap-4">
      <span className={`text-[11px] font-bold tracking-[0.2em] uppercase ${light ? 'text-navy/50' : 'text-white/45'}`}>{t.industries.labels.related}</span>
      {item.solutions.map((s) => (
        <Link
          key={s}
          to={PATHS[s]}
          className={`group inline-flex items-center gap-2 border px-4 py-2.5 text-sm font-semibold transition-colors ${
            light ? 'border-navy/25 text-navy hover:bg-navy hover:text-white' : 'border-white/25 text-white hover:bg-white hover:text-ink'
          }`}
        >
          {t.common.solutions[s].name}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </Link>
      ))}
    </Reveal>
  )
}

function IndustrySection({ id, index, item }: { id: IndustryKey; index: number; item: IndustryEntry }) {
  const layout = LAYOUTS[index]
  const tone = TONES[index]
  const light = tone.includes('text-navy')
  const number = String(index + 1).padStart(2, '0')

  const glyph = (
    <Reveal className={`corner-marks relative flex aspect-square items-center justify-center border ${light ? 'border-navy/15' : 'border-white/10'}`}>
      <div className={`pointer-events-none absolute inset-0 ${light ? 'bg-grid-light' : 'bg-grid'}`} aria-hidden />
      <IndustryGlyph industry={id} className={`relative h-3/4 w-3/4 ${light ? 'text-navy/70' : 'text-white/60'}`} />
      <span className={`absolute bottom-4 left-4 text-[10px] font-semibold tracking-[0.2em] uppercase ${light ? 'text-navy/40' : 'text-white/40'}`}>
        IND—{number}
      </span>
    </Reveal>
  )

  const heading = (
    <>
      <Reveal>
        <span className={`eyebrow ${light ? 'text-steel' : 'text-accent'}`}>
          {number} — {item.tagline}
        </span>
      </Reveal>
      <MaskedText lines={[item.title]} className="display-lg mt-6" />
      <Reveal delay={0.1}>
        <p className={`lead mt-8 max-w-2xl ${light ? 'text-navy/75' : 'text-white/70'}`}>{item.intro}</p>
      </Reveal>
    </>
  )

  return (
    <section id={id} className={`relative scroll-mt-20 overflow-hidden py-24 md:py-32 ${tone}`} aria-label={item.title}>
      <div className="container-x">
        {layout === 'title-wide' ? (
          <>
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>{heading}</div>
              <span
                className={`hidden text-[12rem] leading-none font-extrabold text-transparent lg:block ${
                  light ? '[-webkit-text-stroke:1px_rgb(16_40_63/0.15)]' : '[-webkit-text-stroke:1px_rgb(88_184_210/0.2)]'
                }`}
                aria-hidden
              >
                {number}
              </span>
            </div>
            <div className="mt-16">
              <Lists item={item} light={light} />
            </div>
          </>
        ) : (
          <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-20">
            <div className={`lg:col-span-4 ${layout === 'glyph-right' ? 'lg:order-2' : ''}`}>{glyph}</div>
            <div className={`lg:col-span-8 ${layout === 'glyph-right' ? 'lg:order-1' : ''}`}>
              {heading}
              <div className="mt-14">
                <Lists item={item} light={light} />
              </div>
            </div>
          </div>
        )}
        <Related item={item} light={light} />
      </div>
    </section>
  )
}

export default function IndustriesPage() {
  const { t } = useI18n()
  const p = t.industries

  return (
    <>
      <Seo {...p.seo} />
      <PageHero
        size="tall"
        eyebrow={p.hero.eyebrow}
        titleLines={p.hero.titleLines}
        text={p.hero.text}
        labels={KEYS.map((k) => t.common.industries[k])}
        visual={
          <SceneMount className="h-full w-full" fallback={<BlueprintFallback model="generic" />} label={p.hero.title}>
            <HeroScene variant="wide" />
          </SceneMount>
        }
      />

      {/* Index */}
      <nav aria-label={p.hero.eyebrow} className="sticky top-[72px] z-30 border-y border-white/10 bg-ink/90 backdrop-blur-md lg:top-20">
        <div className="container-x flex gap-8 overflow-x-auto py-4 text-sm whitespace-nowrap">
          {KEYS.map((k, i) => (
            <a key={k} href={`#${k}`} className="flex items-center gap-2 text-white/60 transition-colors hover:text-white">
              <span className="tech-label">{String(i + 1).padStart(2, '0')}</span>
              {t.common.industries[k]}
            </a>
          ))}
        </div>
      </nav>

      {KEYS.map((k, i) => (
        <IndustrySection key={k} id={k} index={i} item={p.items[k]} />
      ))}

      <CtaBand content={p.cta} />
    </>
  )
}
