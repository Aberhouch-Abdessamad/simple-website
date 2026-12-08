import { ROUTES } from '../../config/routes'
import type { CtaSection } from '../../content/types'
import { Button } from '../ui/Button'
import { MaskedText, Reveal } from '../ui/Reveal'

/** Closing call-to-action band. */
export function CtaBand({ content, to = ROUTES.contact }: { content: CtaSection; to?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-steel py-28 text-white md:py-40">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,#58b8d2_0%,transparent_55%),linear-gradient(135deg,#183f5b_0%,#2586a6_100%)]" aria-hidden />
      <svg className="animate-spin-slow pointer-events-none absolute -right-40 -bottom-40 -z-10 h-[640px] w-[640px] opacity-25" viewBox="0 0 200 200" aria-hidden>
        <circle cx="100" cy="100" r="96" fill="none" stroke="#fff" strokeWidth=".4" strokeDasharray="1 3" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="#fff" strokeWidth=".4" />
        <circle cx="100" cy="100" r="40" fill="none" stroke="#fff" strokeWidth=".4" strokeDasharray="4 2" />
      </svg>
      <div className="container-x">
        <Reveal>
          <span className="eyebrow text-white/80">{content.eyebrow}</span>
        </Reveal>
        <MaskedText lines={[content.title]} className="display-lg mt-8 max-w-5xl" />
        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <Reveal delay={0.1}>
            <p className="lead max-w-xl text-white/85">{content.text}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <Button to={to} variant="outline" className="border-white/60">
              {content.button}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
