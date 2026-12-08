import { Activity, Cpu, Crosshair, Network, ShieldCheck } from 'lucide-react'
import { ROUTES } from '../config/routes'
import type { SolutionKey } from '../content/types'
import { useI18n } from '../i18n/useI18n'
import { CtaBand } from '../components/sections/CtaBand'
import { TechnicalDrawing } from '../components/sections/diagrams'
import { IndustryExplorer } from '../components/sections/IndustryExplorer'
import { PageHero } from '../components/sections/PageHero'
import { SolutionRow } from '../components/sections/SolutionShowcase'
import { BlueprintFallback } from '../components/three/BlueprintFallback'
import { ProductLab } from '../components/three/ProductLab'
import { SceneMount } from '../components/three/SceneMount'
import { HeroScene } from '../components/three/scenes'
import { BlockList } from '../components/ui/BlockList'
import { Button } from '../components/ui/Button'
import { FaqList } from '../components/ui/FaqList'
import { MaskedText, Reveal, SectionHeader } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { Seo } from '../components/ui/Seo'

const SOLUTION_ORDER: SolutionKey[] = ['fire', 'microwave', 'leak']

export default function HomePage() {
  const { t } = useI18n()
  const h = t.home

  return (
    <>
      <Seo {...h.seo} />

      {/* 01 — Cinematic 3D hero */}
      <PageHero
        eyebrow={h.hero.eyebrow}
        titleLines={h.hero.titleLines}
        text={h.hero.description}
        labels={h.hero.labels}
        coordinates={h.hero.coordinates}
        visual={
          <SceneMount className="h-full w-full" fallback={<BlueprintFallback model="generic" />} label={t.common.brand.statement}>
            <HeroScene />
          </SceneMount>
        }
        actions={
          <>
            <Button to={ROUTES.solutions}>{h.hero.primary}</Button>
            <Button to={ROUTES.about} variant="outline">
              {h.hero.secondary}
            </Button>
          </>
        }
      />

      {/* 02 — Company introduction */}
      <Section tone="dark">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow text-accent">{h.intro.eyebrow}</span>
            </Reveal>
            <MaskedText lines={h.intro.titleLines} className="display-lg mt-8" />
          </div>
          <div className="lg:col-span-5 lg:pt-16">
            <Reveal delay={0.1}>
              <p className="text-2xl leading-snug font-medium text-white/85">{h.intro.lead}</p>
            </Reveal>
          </div>
        </div>
        <div className="mt-20 lg:mt-28">
          <BlockList items={h.intro.columns} columns={4} />
        </div>
      </Section>

      {/* 03 — Solutions */}
      <Section tone="dark" className="pt-0! md:pt-0! lg:pt-0!">
        <SectionHeader eyebrow={h.solutions.eyebrow} title={h.solutions.title} />
        <div className="mt-8">
          {SOLUTION_ORDER.map((key, i) => (
            <SolutionRow key={key} solution={key} index={i + 1} reverse={i % 2 === 1} {...h.solutions.items[key]} />
          ))}
        </div>
        <Reveal className="mt-10 flex justify-center">
          <Button to={ROUTES.solutions} variant="link">
            {t.common.actions.viewAllSolutions}
          </Button>
        </Reveal>
      </Section>

      {/* 04 — 3D product laboratory */}
      <Section id="lab" tone="navy" grid>
        <SectionHeader eyebrow={h.lab.eyebrow} title={h.lab.title} text={h.lab.text} />
        <div className="mt-14">
          <ProductLab models={['fire', 'microwave', 'leak']} idPrefix="home-lab" />
        </div>
      </Section>

      {/* 05 — Industries */}
      <Section tone="dark">
        <SectionHeader eyebrow={h.industries.eyebrow} title={h.industries.title} text={h.industries.text} />
        <div className="mt-16">
          <IndustryExplorer />
        </div>
      </Section>

      {/* 06 — Engineering philosophy */}
      <section className="relative overflow-hidden bg-ink py-24 md:py-32 lg:py-40">
        <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden />
        <div className="container-x relative grid items-center gap-16 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="eyebrow text-accent">{h.philosophy.eyebrow}</span>
            </Reveal>
            <MaskedText lines={h.philosophy.titleLines} className="display-lg mt-8" />
            <Reveal delay={0.1}>
              <p className="lead mt-8 max-w-xl text-white/65">{h.philosophy.text}</p>
            </Reveal>
          </div>
          <TechnicalDrawing className="mx-auto w-full max-w-[520px]" />
        </div>
        <div className="container-x relative mt-20">
          <BlockList items={h.philosophy.pillars} columns={3} />
        </div>
      </section>

      {/* 07 — Why SAFECORE */}
      <Section tone="light" grid>
        <SectionHeader eyebrow={h.why.eyebrow} title={h.why.title} tone="light" />
        <div className="mt-16">
          <BlockList items={h.why.items} columns={3} tone="light" icons={[Crosshair, Cpu, ShieldCheck, Network, Activity]} />
        </div>
      </Section>

      {/* 08 — FAQ */}
      <Section tone="dark">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader eyebrow={h.faq.eyebrow} title={h.faq.title} />
          <FaqList items={h.faq.items} />
        </div>
      </Section>

      {/* 09 — Final CTA */}
      <CtaBand content={h.cta} />
    </>
  )
}
