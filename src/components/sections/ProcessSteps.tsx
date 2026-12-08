import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { ProcessSection } from '../../content/types'
import { useI18n } from '../../i18n/useI18n'
import { gsap, reducedMotion, ScrollTrigger } from '../../lib/gsap'
import { SectionHeader } from '../ui/Reveal'
import { Section } from '../ui/Section'

/**
 * Scroll-driven technical process: a progress rail fills as the user scrolls,
 * each step activates in turn and a sticky diagram highlights the active stage.
 */
export function ProcessSteps({
  id,
  content,
  diagram,
  tone = 'navy',
}: {
  id?: string
  content: ProcessSection
  diagram?: (active: number) => ReactNode
  tone?: 'navy' | 'dark'
}) {
  const { t } = useI18n()
  const listRef = useRef<HTMLOListElement>(null)
  const railRef = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const list = listRef.current
    const rail = railRef.current
    if (!list || !rail) return
    const ctx = gsap.context(() => {
      if (!reducedMotion()) {
        gsap.fromTo(
          rail,
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 60%', end: 'bottom 60%', scrub: 0.6 } },
        )
      } else {
        gsap.set(rail, { scaleY: 1 })
      }
      list.querySelectorAll<HTMLElement>('[data-step]').forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 62%',
          end: 'bottom 62%',
          onToggle: (self) => self.isActive && setActive(i),
        })
      })
    }, list)
    return () => ctx.revert()
  }, [content.steps.length])

  return (
    <Section id={id} tone={tone} grid>
      <SectionHeader eyebrow={content.eyebrow} title={content.title} text={content.text} />
      <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-2 lg:gap-20">
        <ol ref={listRef} className="relative pl-10">
          <span className="absolute top-0 bottom-0 left-[11px] w-px bg-white/12" aria-hidden />
          <span ref={railRef} className="absolute top-0 bottom-0 left-[11px] w-px origin-top bg-accent" aria-hidden />
          {content.steps.map((step, i) => (
            <li key={step.title} data-step className="relative pb-16 last:pb-0" aria-current={active === i ? 'step' : undefined}>
              <span
                className={`absolute top-1 -left-10 flex h-[23px] w-[23px] items-center justify-center rounded-full border text-[10px] font-bold transition-all duration-500 ${
                  active >= i ? 'border-accent bg-accent text-ink' : 'border-white/30 bg-navy text-white/60'
                }`}
                aria-hidden
              >
                {i + 1}
              </span>
              <span className="tech-label">
                {t.common.steps} {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className={`mt-3 text-2xl font-bold transition-colors duration-500 md:text-3xl ${active === i ? 'text-white' : 'text-white/55'}`}>{step.title}</h3>
              <p className={`mt-3 max-w-lg leading-relaxed transition-colors duration-500 ${active === i ? 'text-white/75' : 'text-white/45'}`}>{step.text}</p>
            </li>
          ))}
        </ol>
        {diagram && (
          <div className="hidden lg:block">
            <div className="sticky top-32">{diagram(active)}</div>
          </div>
        )}
      </div>
      {content.note && <p className="mt-16 max-w-3xl border-l border-signal/50 pl-4 text-sm leading-relaxed text-white/50">{content.note}</p>}
    </Section>
  )
}
