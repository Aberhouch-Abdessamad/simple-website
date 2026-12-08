import { Activity, BatteryFull, BellRing, Droplets, EyeOff, Gauge, Hammer, Lock, MonitorSmartphone, Power, Radio, TriangleAlert, UserCheck } from 'lucide-react'
import { useI18n } from '../i18n/useI18n'
import { ApplicationsGrid } from '../components/sections/ApplicationsGrid'
import { FlowDiagram } from '../components/sections/diagrams'
import { InquiryBlock } from '../components/sections/InquiryBlock'
import { PageHero } from '../components/sections/PageHero'
import { ProcessSteps } from '../components/sections/ProcessSteps'
import { ChallengeSection, FaqSectionBlock, FeaturesSection, GuidanceSplit, SpecsSection } from '../components/sections/ProductSections'
import { RelatedSolutions } from '../components/sections/RelatedSolutions'
import { BlueprintFallback } from '../components/three/BlueprintFallback'
import { ProductLab } from '../components/three/ProductLab'
import { SceneMount } from '../components/three/SceneMount'
import { ShowcaseScene } from '../components/three/scenes'
import { Button } from '../components/ui/Button'
import { MaskedText, Reveal, SectionHeader } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { Seo } from '../components/ui/Seo'
import { ConfirmBadge } from '../components/ui/Status'

export default function FireHydrantPage() {
  const { t } = useI18n()
  const p = t.fire

  return (
    <>
      <Seo {...p.seo} />

      <PageHero
        eyebrow={p.hero.eyebrow}
        titleLines={p.hero.titleLines}
        text={p.hero.text}
        labels={p.hero.labels}
        visual={
          <SceneMount className="h-full w-full" fallback={<BlueprintFallback model="fire" />} label={p.hero.title}>
            <ShowcaseScene model="fire" align="right" />
          </SceneMount>
        }
        actions={
          <>
            <Button href="#architecture">{p.architecture.eyebrow.replace(/^\d+ — /, '')}</Button>
            <Button href="#quote" variant="outline">
              {t.common.actions.requestQuote}
            </Button>
          </>
        }
      />

      <ChallengeSection content={p.challenge} icons={[Lock, Hammer, Droplets, TriangleAlert, EyeOff]} />

      {/* Our solution */}
      <Section tone="light" grid>
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="eyebrow text-steel">{p.solution.eyebrow}</span>
            </Reveal>
            <MaskedText lines={[p.solution.title]} className="display-lg mt-8 text-navy" />
          </div>
          <div className="space-y-6 lg:col-span-6 lg:pt-20">
            {p.solution.paragraphs.map((para, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className="text-lg leading-relaxed text-navy/80">{para}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-20 grid gap-px border border-navy/15 bg-navy/15 md:grid-cols-2">
          {[p.solution.purpose, p.solution.intendedUse].map((b, i) => (
            <Reveal key={b.title} delay={i * 0.1} className="bg-mist p-8 md:p-10">
              <span className="text-xs font-bold tracking-[0.2em] text-steel uppercase">{b.title}</span>
              <p className="mt-4 text-xl leading-snug font-semibold text-navy">{b.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {p.solution.benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.06} className="border-t-2 border-steel pt-5">
              <h3 className="font-bold text-navy">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/70">{b.text}</p>
              <ConfirmBadge status={b.status} className="mt-3" />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Product architecture — exploded 3D view */}
      <Section id="architecture" tone="navy" grid>
        <SectionHeader eyebrow={p.architecture.eyebrow} title={p.architecture.title} text={p.architecture.text} />
        <div className="mt-14">
          <ProductLab models={['fire']} idPrefix="fire-lab" />
        </div>
      </Section>

      <ProcessSteps
        tone="dark"
        content={p.how}
        diagram={(active) => (
          <FlowDiagram active={active} nodes={[Activity, Radio, UserCheck, Power].map((icon, i) => ({ icon, label: p.how.steps[i].title }))} />
        )}
      />

      <FeaturesSection content={p.features} icons={[EyeOff, BellRing, Power, Gauge, BatteryFull, MonitorSmartphone]} />

      <ApplicationsGrid content={p.applications} />

      <GuidanceSplit content={p.installation} />

      <SpecsSection content={p.specs} />

      <FaqSectionBlock content={p.faq} />

      <RelatedSolutions content={p.related} keys={['microwave', 'leak']} />

      <InquiryBlock id="quote" content={p.quote} source="fire" solution="fire" />
    </>
  )
}
