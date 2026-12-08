import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ROUTES } from '../../config/routes'
import type { SolutionKey } from '../../content/types'
import { useI18n } from '../../i18n/useI18n'
import { BlueprintFallback } from '../three/BlueprintFallback'
import { SceneMount } from '../three/SceneMount'
import { ShowcaseScene } from '../three/scenes'
import { Button } from '../ui/Button'
import { MaskedText, Reveal } from '../ui/Reveal'

const PATHS: Record<SolutionKey, string> = { fire: ROUTES.fire, microwave: ROUTES.microwave, leak: ROUTES.leak }

/** One staggered solution row: dedicated 3D composition + editorial copy. */
export function SolutionRow({
  solution,
  index,
  headline,
  description,
  labels,
  reverse = false,
}: {
  solution: SolutionKey
  index: number
  headline: string
  description: string
  labels: string[]
  reverse?: boolean
}) {
  const { t } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const numberY = useTransform(scrollYProgress, [0, 1], ['30%', '-30%'])
  const visualY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])

  return (
    <article ref={ref} className="relative grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
      <motion.span
        style={{ y: numberY }}
        className={`pointer-events-none absolute top-0 hidden text-[22vw] leading-none font-extrabold text-transparent select-none [-webkit-text-stroke:1px_rgb(88_184_210/0.12)] lg:block ${
          reverse ? 'left-0' : 'right-0'
        }`}
        aria-hidden
      >
        0{index}
      </motion.span>

      <motion.div style={{ y: visualY }} className={`relative lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
        <div className="corner-marks relative aspect-[4/3] border border-white/10 bg-[radial-gradient(ellipse_at_50%_45%,#183f5b_0%,#091725_72%)]">
          <SceneMount className="absolute inset-0" fallback={<BlueprintFallback model={solution} />} label={headline}>
            <ShowcaseScene model={solution} />
          </SceneMount>
          <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap gap-2">
            {labels.map((l) => (
              <span key={l} className="border border-white/15 bg-ink/60 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-white/75 uppercase backdrop-blur">
                {l}
              </span>
            ))}
          </div>
          <span className="tech-label pointer-events-none absolute right-4 bottom-4">{t.common.status.illustrative}</span>
        </div>
      </motion.div>

      <div className={`relative lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
        <Reveal>
          <span className="tech-label">
            0{index} — {t.common.solutions[solution].name}
          </span>
        </Reveal>
        <MaskedText lines={[headline]} as="h3" className="display-md mt-5" />
        <Reveal delay={0.1}>
          <p className="lead mt-6 text-white/65">{description}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <Button to={PATHS[solution]} variant="outline" className="mt-10">
            {t.common.actions.exploreSolution}
          </Button>
        </Reveal>
      </div>
    </article>
  )
}
