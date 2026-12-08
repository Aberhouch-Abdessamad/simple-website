import { Check, ClipboardList, FileText, MessagesSquare, SearchCheck } from 'lucide-react'
import { ROUTES } from '../config/routes'
import type { SolutionKey } from '../content/types'
import { useI18n } from '../i18n/useI18n'
import { CtaBand } from '../components/sections/CtaBand'
import { FlowDiagram } from '../components/sections/diagrams'
import { PageHero } from '../components/sections/PageHero'
import { ProcessSteps } from '../components/sections/ProcessSteps'
import { BlueprintFallback } from '../components/three/BlueprintFallback'
import { SceneMount } from '../components/three/SceneMount'
import { ShowcaseScene } from '../components/three/scenes'
import { BlockList } from '../components/ui/BlockList'
import { Button } from '../components/ui/Button'
import { FaqList } from '../components/ui/FaqList'
import { MaskedText, Reveal, SectionHeader } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { Seo } from '../components/ui/Seo'

const ORDER: { key: SolutionKey; to: string }[] = [
  { key: 'fire', to: ROUTES.fire },
  { key: 'microwave', to: ROUTES.microwave },
  { key: 'leak', to: ROUTES.leak },
]

export default function SolutionsPage() {
  const { t } = useI18n()
  const s = t.solutions

  return (
    <>
      <Seo {...s.seo} />
      <PageHero
        size="tall"
        eyebrow={s.hero.eyebrow}
        titleLines={s.hero.titleLines}
        text={s.hero.text}
        labels={ORDER.map((o) => t.common.solutions[o.key].name)}
        visual={
          <SceneMount className="h-full w-full" fallback={<BlueprintFallback model="generic" />} label={s.hero.title}>
            <ShowcaseScene model="trio" align="right" />
          </SceneMount>
        }
      />

      <Section tone="dark">
        <SectionHeader eyebrow={s.overview.eyebrow} title={s.overview.title} text={s.overview.text} />
        <div className="mt-20 grid gap-px border border-white/10 bg-white/10 lg:grid-cols-3">
          {ORDER.map(({ key, to }, i) => {
            const item = s.items[key]
            return (
              <Reveal key={key} delay={i * 0.1} className="group relative flex flex-col bg-ink p-8 transition-colors duration-500 hover:bg-navy md:p-10">
                <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 group-hover:scale-x-100" aria-hidden />
                <span className="tech-label">0{i + 1}</span>
                <MaskedText lines={[t.common.solutions[key].name]} as="h2" className="mt-10 text-3xl font-extrabold tracking-tight" />
                <p className="mt-5 leading-relaxed text-white/65">{item.summary}</p>
                <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
                  {item.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm text-white/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-xs leading-relaxed text-white/45">{item.audience}</p>
                <div className="mt-auto pt-10">
                  <Button to={to} variant="outline">
                    {t.common.actions.exploreSolution}
                  </Button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Section>

      <Section tone="light" grid>
        <SectionHeader eyebrow={s.synergy.eyebrow} title={s.synergy.title} tone="light" />
        <div className="mt-16">
          <BlockList items={s.synergy.items} columns={3} tone="light" />
        </div>
      </Section>

      <ProcessSteps
        content={s.approach}
        diagram={(active) => (
          <FlowDiagram
            active={active}
            nodes={[SearchCheck, MessagesSquare, ClipboardList, FileText].map((icon, i) => ({ icon, label: s.approach.steps[i].title }))}
          />
        )}
      />

      <Section tone="dark">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader eyebrow={s.faq.eyebrow} title={s.faq.title} />
          <FaqList items={s.faq.items} />
        </div>
      </Section>

      <CtaBand content={s.cta} />
    </>
  )
}
