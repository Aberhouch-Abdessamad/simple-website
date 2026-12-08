import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useI18n } from '../../i18n/useI18n'
import { EASE } from '../../lib/motion'
import { MaskedText } from '../ui/Reveal'

/**
 * Full-height page hero: 3D visual in the background, editorial headline on top,
 * technical labels and a scroll indicator.
 */
export function PageHero({
  eyebrow,
  titleLines,
  text,
  visual,
  labels,
  coordinates,
  actions,
  size = 'full',
}: {
  eyebrow: string
  titleLines: string[]
  text?: string
  visual: ReactNode
  labels?: string[]
  coordinates?: string[]
  actions?: ReactNode
  size?: 'full' | 'tall'
}) {
  const { t } = useI18n()
  return (
    <section className={`relative isolate overflow-hidden bg-ink ${size === 'full' ? 'min-h-[100svh]' : 'min-h-[88svh]'}`}>
      {/* 3D / visual layer */}
      <div className="absolute inset-0 -z-10">{visual}</div>
      {/* Legibility gradients */}
      <div className="pointer-events-none absolute inset-0 -z-[5] bg-[linear-gradient(90deg,#091725_0%,rgb(9_23_37/0.85)_32%,rgb(9_23_37/0)_68%)]" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-48 bg-linear-to-t from-ink to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-[5] h-40 bg-linear-to-b from-ink/80 to-transparent" aria-hidden />

      <div className={`container-x pointer-events-none flex flex-col justify-end pt-36 pb-28 md:justify-center md:pb-24 ${size === 'full' ? 'min-h-[100svh]' : 'min-h-[88svh]'}`}>
        <div className="pointer-events-auto max-w-3xl">
          <motion.span
            className="eyebrow text-accent"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0, transition: { duration: 0.9, ease: EASE, delay: 0.5 } }}
          >
            {eyebrow}
          </motion.span>
          <MaskedText as="h1" lines={titleLines} animateOnMount delay={0.55} className="display-xl mt-7" />
          {text && (
            <motion.p
              className="lead mt-8 max-w-xl text-white/70"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 1, ease: EASE, delay: 0.95 } }}
            >
              {text}
            </motion.p>
          )}
          {actions && (
            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 1, ease: EASE, delay: 1.1 } }}
            >
              {actions}
            </motion.div>
          )}
        </div>
      </div>

      {/* Technical overlays */}
      {labels && labels.length > 0 && (
        <motion.ul
          className="pointer-events-none absolute top-1/2 right-8 hidden -translate-y-1/2 flex-col gap-5 xl:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 1.4, duration: 1 } }}
          aria-hidden
        >
          {labels.map((l, i) => (
            <li key={l} className="flex items-center justify-end gap-3">
              <span className="tech-label text-white/60">{l}</span>
              <span className="h-px w-10 bg-accent/60" />
              <span className="tech-label">{String(i + 1).padStart(2, '0')}</span>
            </li>
          ))}
        </motion.ul>
      )}

      <div className="container-x pointer-events-none absolute inset-x-0 bottom-8 flex items-end justify-between">
        <div className="flex items-center gap-4" aria-hidden>
          <span className="relative block h-12 w-px overflow-hidden bg-white/15">
            <span className="animate-scroll-line absolute inset-0 bg-accent" />
          </span>
          <span className="tech-label text-white/60">{t.common.scroll}</span>
        </div>
        {coordinates && (
          <div className="hidden gap-6 sm:flex" aria-hidden>
            {coordinates.map((c) => (
              <span key={c} className="tech-label text-white/45">
                {c}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
