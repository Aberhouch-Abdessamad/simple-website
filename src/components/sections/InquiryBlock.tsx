import { Check } from 'lucide-react'
import type { InquirySection, SolutionKey } from '../../content/types'
import type { InquirySource } from '../../lib/api'
import { InquiryForm } from '../forms/InquiryForm'
import { Reveal, SectionHeader } from '../ui/Reveal'
import { Section } from '../ui/Section'

/** Product-page inquiry section: what to include + the inquiry form. */
export function InquiryBlock({
  id,
  content,
  source,
  solution,
  technical = false,
}: {
  id?: string
  content: InquirySection
  source: InquirySource
  solution: SolutionKey
  technical?: boolean
}) {
  return (
    <Section id={id} tone="navy" grid>
      <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div>
          <SectionHeader eyebrow={content.eyebrow} title={content.title} text={content.text} />
          <Reveal delay={0.2}>
            <ul className="mt-12 space-y-4 border-t border-white/12 pt-8">
              {content.aside.map((item) => (
                <li key={item} className="flex items-start gap-3 text-white/70">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <InquiryForm source={source} defaultSolution={solution} technical={technical} />
        </Reveal>
      </div>
    </Section>
  )
}
