import { Bell, BellRing, Building2, CalendarClock, Droplets, Gauge, HardHat, MapPinned, Power, Search, Settings2, Upload, Waves, Wrench, Activity } from 'lucide-react'
import { useI18n } from '../i18n/useI18n'
import { ApplicationsGrid } from '../components/sections/ApplicationsGrid'
import { FlowDiagram } from '../components/sections/diagrams'
import { InquiryBlock } from '../components/sections/InquiryBlock'
import { PageHero } from '../components/sections/PageHero'
import { ProcessSteps } from '../components/sections/ProcessSteps'
import { ChallengeSection, FaqSectionBlock, FeaturesSection, SpecsSection } from '../components/sections/ProductSections'
import { RelatedSolutions } from '../components/sections/RelatedSolutions'
import { BlueprintFallback } from '../components/three/BlueprintFallback'
import { ProductLab } from '../components/three/ProductLab'
import { SceneMount } from '../components/three/SceneMount'
import { ShowcaseScene } from '../components/three/scenes'
import { BlockList } from '../components/ui/BlockList'
import { Button } from '../components/ui/Button'
import { MaskedText, Reveal, SectionHeader } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { Seo } from '../components/ui/Seo'
import { ConfirmBadge } from '../components/ui/Status'

export default function LeakDetectionPage() {
  const { t } = useI18n()
  const p = t.leak
  const s = t.common.status

  return (
    <>
      <Seo {...p.seo} />

      <PageHero
        eyebrow={p.hero.eyebrow}
        titleLines={p.hero.titleLines}
        text={p.hero.text}
        labels={p.hero.labels}
        visual={
          <SceneMount className="h-full w-full" fallback={<BlueprintFallback model="leak" />} label={p.hero.title}>
            <ShowcaseScene model="leak" align="right" />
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

      <ChallengeSection content={p.problem} icons={[Search, Building2, Droplets, Wrench, MapPinned]} />

      {/* The solution */}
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
        <div className="mt-20 grid gap-px border border-navy/15 bg-navy/15 md:grid-cols-3">
          {p.solution.highlights.map((b, i) => {
            const Icon = [Gauge, Settings2, Power][i]
            return (
              <Reveal key={b.title} delay={i * 0.08} className="bg-mist p-8">
                {Icon && <Icon className="h-7 w-7 text-steel" strokeWidth={1.4} aria-hidden />}
                <h3 className="mt-8 text-xl font-bold text-navy">{b.title}</h3>
                <p className="mt-2 text-navy/70">{b.text}</p>
                <ConfirmBadge status={b.status} className="mt-4" />
              </Reveal>
            )
          })}
        </div>
      </Section>

      <ProcessSteps
        tone="dark"
        content={p.how}
        diagram={(active) => (
          <FlowDiagram active={active} nodes={[Gauge, Activity, Upload, BellRing, HardHat].map((icon, i) => ({ icon, label: p.how.steps[i].title }))} />
        )}
      />

      {/* System architecture — interactive 3D */}
      <Section id="architecture" tone="navy" grid>
        <SectionHeader eyebrow={p.architecture.eyebrow} title={p.architecture.title} text={p.architecture.text} />
        <div className="mt-14">
          <ProductLab models={['leak']} idPrefix="leak-lab" />
        </div>
      </Section>

      {/* Detection technology */}
      <Section tone="dark" grid>
        <SectionHeader eyebrow={p.detection.eyebrow} title={p.detection.title} text={p.detection.text} />
        <div className="mt-16 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
          {p.detection.methods.map((m, i) => {
            const product = m.kind === 'product'
            return (
              <Reveal key={m.title} delay={i * 0.06} className={`relative p-8 md:p-10 ${product ? 'bg-deep' : 'bg-ink'}`}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] uppercase ${product ? 'bg-accent text-ink' : 'border border-white/20 text-white/60'}`}>
                    {product ? s.productMethod : s.generalMethod}
                  </span>
                  <ConfirmBadge status={m.status} />
                </div>
                <div className="mt-8 flex items-start gap-4">
                  {product ? <Waves className="mt-1 h-6 w-6 shrink-0 text-accent" aria-hidden /> : <Bell className="mt-1 h-6 w-6 shrink-0 text-white/30" aria-hidden />}
                  <div>
                    <h3 className="text-2xl font-bold">{m.title}</h3>
                    <p className="mt-3 leading-relaxed text-white/65">{m.text}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Section>

      <FeaturesSection content={p.features} icons={[Gauge, BellRing, CalendarClock, Power, Settings2, Activity]} />

      <ApplicationsGrid content={p.applications} />

      {/* Installation & integration */}
      <Section tone="navy" grid>
        <SectionHeader eyebrow={p.integration.eyebrow} title={p.integration.title} />
        <div className="mt-16">
          <BlockList items={p.integration.items} columns={3} />
        </div>
      </Section>

      <SpecsSection content={p.specs} />

      <FaqSectionBlock content={p.faq} />

      <RelatedSolutions content={p.related} keys={['fire', 'microwave']} />

      <InquiryBlock id="quote" content={p.quote} source="leak" solution="leak" />
    </>
  )
}
