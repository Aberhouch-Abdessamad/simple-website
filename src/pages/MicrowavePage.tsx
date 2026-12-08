import { useI18n } from '../i18n/useI18n'
import { ApplicationsGrid } from '../components/sections/ApplicationsGrid'
import { WaveguideDiagram } from '../components/sections/diagrams'
import { InquiryBlock } from '../components/sections/InquiryBlock'
import { PageHero } from '../components/sections/PageHero'
import { FaqSectionBlock, SpecsSection } from '../components/sections/ProductSections'
import { RelatedSolutions } from '../components/sections/RelatedSolutions'
import { BlueprintFallback } from '../components/three/BlueprintFallback'
import { ProductLab } from '../components/three/ProductLab'
import { SceneMount } from '../components/three/SceneMount'
import { ShowcaseScene } from '../components/three/scenes'
import { BlockList } from '../components/ui/BlockList'
import { Button } from '../components/ui/Button'
import { Reveal, SectionHeader } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { Seo } from '../components/ui/Seo'
import { ConfirmBadge, ConfirmLegend } from '../components/ui/Status'

export default function MicrowavePage() {
  const { t } = useI18n()
  const p = t.microwave

  return (
    <>
      <Seo {...p.seo} />

      <PageHero
        eyebrow={p.hero.eyebrow}
        titleLines={p.hero.titleLines}
        text={p.hero.text}
        labels={p.hero.labels}
        visual={
          <SceneMount className="h-full w-full" fallback={<BlueprintFallback model="microwave" />} label={p.hero.title}>
            <ShowcaseScene model="microwave" align="right" explode />
          </SceneMount>
        }
        actions={
          <>
            <Button href="#exploration">{p.lab.eyebrow.replace(/^\d+ — /, '')}</Button>
            <Button href="#inquiry" variant="outline">
              {p.inquiry.eyebrow.replace(/^\d+ — /, '')}
            </Button>
          </>
        }
      />

      {/* Introduction */}
      <Section tone="dark">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeader eyebrow={p.introduction.eyebrow} title={p.introduction.title} />
          </div>
          <div className="border-t border-white/12">
            {p.introduction.items.map((item, i) => (
              <Reveal key={item.title} delay={0.05}>
                <div className="grid gap-4 border-b border-white/12 py-10 md:grid-cols-[60px_1fr]">
                  <span className="tech-label pt-1">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-2xl font-bold">{item.title}</h3>
                    <p className="mt-4 text-lg leading-relaxed text-white/65">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Product categories */}
      <Section tone="light" grid>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader eyebrow={p.categories.eyebrow} title={p.categories.title} text={p.categories.text} tone="light" />
        </div>
        <div className="mt-16 grid gap-px border border-navy/15 bg-navy/15 md:grid-cols-2 lg:grid-cols-5">
          {p.categories.items.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06} className="group flex flex-col bg-mist p-7 transition-colors duration-500 hover:bg-white">
              <span className="text-sm font-bold text-steel tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-10 text-xl font-bold text-navy">{c.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/70">{c.text}</p>
              <ConfirmBadge status={c.status} className="mt-6 self-start" />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 3D exploration */}
      <Section id="exploration" tone="navy" grid>
        <SectionHeader eyebrow={p.lab.eyebrow} title={p.lab.title} text={p.lab.text} />
        <div className="mt-14">
          <ProductLab models={['microwave']} idPrefix="mw-lab" />
        </div>
      </Section>

      {/* Technical principles */}
      <Section tone="dark" grid>
        <SectionHeader eyebrow={p.principles.eyebrow} title={p.principles.title} text={p.principles.text} />
        <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="border-t border-white/12">
            {p.principles.items.map((item, i) => (
              <Reveal key={item.title} delay={0.04}>
                <div className="border-b border-white/12 py-8">
                  <div className="flex items-baseline gap-5">
                    <span className="tech-label">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="text-xl font-bold">{item.title}</h3>
                  </div>
                  <p className="mt-3 pl-10 leading-relaxed text-white/65">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <WaveguideDiagram labels={p.principles.diagram} />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Materials & manufacturing */}
      <Section tone="light" grid>
        <SectionHeader eyebrow={p.materials.eyebrow} title={p.materials.title} text={p.materials.text} tone="light" />
        <div className="mt-16">
          <BlockList items={p.materials.items} columns={3} tone="light" />
        </div>
        <Reveal>
          <p className="mt-6 max-w-3xl border-l-2 border-signal pl-4 text-sm leading-relaxed text-navy/70">{p.materials.disclaimer}</p>
        </Reveal>
      </Section>

      <SpecsSection content={p.specs} />

      <ApplicationsGrid content={p.applications} tone="dark" />

      {/* Quality & engineering */}
      <Section tone="navy">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader eyebrow={p.quality.eyebrow} title={p.quality.title} />
          <Reveal>
            <ConfirmLegend className="max-w-sm" />
          </Reveal>
        </div>
        <div className="mt-16">
          <BlockList items={p.quality.items} columns={4} />
        </div>
      </Section>

      <FaqSectionBlock content={p.faq} />

      <RelatedSolutions content={p.related} keys={['fire', 'leak']} />

      <InquiryBlock id="inquiry" content={p.inquiry} source="microwave" solution="microwave" technical />
    </>
  )
}
