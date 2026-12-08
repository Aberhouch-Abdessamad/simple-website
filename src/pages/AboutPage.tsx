import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../config/routes'
import type { SolutionKey } from '../content/types'
import { useI18n } from '../i18n/useI18n'
import { CtaBand } from '../components/sections/CtaBand'
import { TechnicalDrawing } from '../components/sections/diagrams'
import { PageHero } from '../components/sections/PageHero'
import { BlueprintFallback } from '../components/three/BlueprintFallback'
import { SceneMount } from '../components/three/SceneMount'
import { ShowcaseScene } from '../components/three/scenes'
import { BlockList } from '../components/ui/BlockList'
import { MaskedText, Reveal, SectionHeader } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { Seo } from '../components/ui/Seo'
import { Placeholder } from '../components/ui/Status'

const EXPERTISE: { key: SolutionKey; to: string }[] = [
  { key: 'fire', to: ROUTES.fire },
  { key: 'microwave', to: ROUTES.microwave },
  { key: 'leak', to: ROUTES.leak },
]

export default function AboutPage() {
  const { t } = useI18n()
  const p = t.about

  return (
    <>
      <Seo {...p.seo} />
      <PageHero
        size="tall"
        eyebrow={p.hero.eyebrow}
        titleLines={p.hero.titleLines}
        text={p.hero.text}
        visual={
          <SceneMount className="h-full w-full" fallback={<BlueprintFallback model="generic" />} label={p.hero.title}>
            <ShowcaseScene model="core" align="right" sparkles={false} />
          </SceneMount>
        }
      />

      {/* Company overview */}
      <Section tone="dark">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow={p.overview.eyebrow} title={p.overview.title} />
          </div>
          <div className="space-y-8 lg:col-span-7 lg:pt-14">
            {p.overview.paragraphs.map((para, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className={i === 0 ? 'text-2xl leading-snug font-medium text-white/90' : 'text-lg leading-relaxed text-white/65'}>{para}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Mission & vision */}
      <section className="grid bg-mist text-navy md:grid-cols-2">
        {[p.mission, p.vision].map((b, i) => (
          <div key={b.title} className={`relative overflow-hidden px-6 py-24 sm:px-12 md:py-32 lg:px-20 ${i === 1 ? 'bg-navy text-white' : ''}`}>
            <Reveal>
              <span className={`eyebrow ${i === 1 ? 'text-accent' : 'text-steel'}`}>{b.title}</span>
            </Reveal>
            <MaskedText lines={[b.text]} as="p" className="mt-8 max-w-xl text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight font-bold tracking-tight" />
          </div>
        ))}
      </section>

      {/* Expertise */}
      <Section tone="dark">
        <SectionHeader eyebrow={p.expertise.eyebrow} title={p.expertise.title} />
        <div className="mt-16 border-t border-white/12">
          {EXPERTISE.map(({ key, to }, i) => (
            <Reveal key={key} delay={i * 0.06}>
              <Link to={to} className="group grid gap-4 border-b border-white/12 py-10 md:grid-cols-[80px_1fr_1.4fr_auto] md:items-center md:gap-10">
                <span className="tech-label">0{i + 1}</span>
                <span className="text-2xl font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">{t.common.solutions[key].name}</span>
                <span className="leading-relaxed text-white/65">{p.expertise.items[key]}</span>
                <ArrowUpRight className="h-6 w-6 text-white/40 transition-colors group-hover:text-accent" aria-hidden />
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Engineering philosophy */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden />
        <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeader eyebrow={p.philosophy.eyebrow} title={p.philosophy.title} />
            <div className="mt-14">
              <BlockList items={p.philosophy.items} columns={3} />
            </div>
          </div>
          <TechnicalDrawing className="mx-auto w-full max-w-[460px]" />
        </div>
      </section>

      {/* Quality approach */}
      <Section tone="light" grid>
        <SectionHeader eyebrow={p.quality.eyebrow} title={p.quality.title} tone="light" />
        <div className="mt-16">
          <BlockList items={p.quality.items} columns={4} tone="light" />
        </div>
      </Section>

      {/* Innovation */}
      <Section tone="dark">
        <SectionHeader eyebrow={p.innovation.eyebrow} title={p.innovation.title} />
        <div className="mt-16">
          <BlockList items={p.innovation.items} columns={3} />
        </div>
      </Section>

      {/* Company facts — editable placeholders, never invented */}
      <Section tone="navy" grid>
        <SectionHeader eyebrow={p.facts.eyebrow} title={p.facts.title} text={p.facts.text} />
        <div className="mt-14 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {p.facts.items.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.05} className="bg-navy p-8">
              <span className="tech-label">{f.label}</span>
              <div className="mt-6">
                <Placeholder />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand content={p.cta} />
    </>
  )
}
