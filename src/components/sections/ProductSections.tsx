import type { LucideIcon } from 'lucide-react'
import type { Block, FaqSection, FeatureSection, SectionIntro, SpecSection } from '../../content/types'
import { useI18n } from '../../i18n/useI18n'
import { BlockList } from '../ui/BlockList'
import { FaqList } from '../ui/FaqList'
import { Reveal, SectionHeader } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SpecTable } from '../ui/SpecTable'
import { ConfirmBadge, ConfirmLegend } from '../ui/Status'

/* Sections shared by the three product pages. */

export function ChallengeSection({ id, content, icons }: { id?: string; content: SectionIntro & { items: Block[] }; icons: LucideIcon[] }) {
  return (
    <Section id={id} tone="dark" grid>
      <SectionHeader eyebrow={content.eyebrow} title={content.title} text={content.text} />
      <div className="mt-20 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
        {content.items.map((item, i) => {
          const Icon = icons[i]
          return (
            <Reveal key={item.title} delay={i * 0.07} className="group relative flex min-h-[320px] flex-col bg-ink p-7 transition-colors duration-500 hover:bg-navy">
              <span className="tech-label">{String(i + 1).padStart(2, '0')}</span>
              {/* technical pictogram */}
              <div className="relative my-8 flex h-24 items-center justify-center">
                <svg viewBox="0 0 100 100" className="absolute h-24 w-24 text-white/15 transition-transform duration-1000 group-hover:rotate-90" aria-hidden>
                  <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeDasharray="2 4" />
                  <path d="M50 0v14M50 86v14M0 50h14M86 50h14" stroke="currentColor" />
                </svg>
                {Icon && <Icon className="relative h-9 w-9 text-accent" strokeWidth={1.2} aria-hidden />}
              </div>
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{item.text}</p>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

export function FeaturesSection({ id, content, icons }: { id?: string; content: FeatureSection; icons?: LucideIcon[] }) {
  return (
    <Section id={id} tone="dark">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader eyebrow={content.eyebrow} title={content.title} text={content.text} />
        <Reveal>
          <ConfirmLegend className="max-w-sm" />
        </Reveal>
      </div>
      <div className="mt-16">
        <BlockList items={content.items} columns={3} icons={icons} />
      </div>
    </Section>
  )
}

export function SpecsSection({ id, content }: { id?: string; content: SpecSection }) {
  return (
    <Section id={id} tone="navy" grid>
      <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <SectionHeader eyebrow={content.eyebrow} title={content.title} text={content.text} />
          <Reveal delay={0.2}>
            <ConfirmLegend className="mt-8 max-w-sm" />
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <SpecTable rows={content.rows} />
        </Reveal>
      </div>
    </Section>
  )
}

export function FaqSectionBlock({ id, content }: { id?: string; content: FaqSection }) {
  return (
    <Section id={id} tone="dark">
      <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeader eyebrow={content.eyebrow} title={content.title} />
        <FaqList items={content.items} />
      </div>
    </Section>
  )
}

/** Two-column split between general guidance and manufacturer-specific instructions. */
export function GuidanceSplit({ content }: { content: SectionIntro & { general: Block[]; manufacturer: Block[] } }) {
  const { t } = useI18n()
  return (
    <Section tone="light" grid>
      <SectionHeader eyebrow={content.eyebrow} title={content.title} text={content.text} tone="light" />
      <div className="mt-16 grid gap-14 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h3 className="mb-6 flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-steel uppercase">
            <span className="h-2 w-2 bg-steel" aria-hidden />
            {t.common.status.generalGuidance}
          </h3>
          <ol className="border-t border-navy/15">
            {content.general.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.05}>
                <li className="grid grid-cols-[40px_1fr] gap-4 border-b border-navy/15 py-6">
                  <span className="text-sm font-bold text-steel tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h4 className="font-bold text-navy">{b.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-navy/70">{b.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="mb-6 flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-signal uppercase">
            <span className="h-2 w-2 bg-signal" aria-hidden />
            {t.common.status.manufacturerSpecific}
          </h3>
          <div className="space-y-4">
            {content.manufacturer.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="border border-dashed border-navy/25 bg-white/60 p-6">
                  <h4 className="font-bold text-navy">{b.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-navy/70">{b.text}</p>
                  <ConfirmBadge status={b.status} className="mt-4" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
