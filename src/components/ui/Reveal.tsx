import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ElementType, ReactNode } from 'react'
import { EASE, VIEWPORT } from '../../lib/motion'

/** Fades and lifts content into view once. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  ...rest
}: { children: ReactNode; delay?: number; y?: number } & Omit<HTMLMotionProps<'div'>, 'children'>) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, ease: EASE, delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/**
 * Masked line-by-line text reveal for large headings.
 * Each line slides up from behind a mask with a stagger.
 */
export function MaskedText({
  lines,
  as: Tag = 'h2',
  className = '',
  lineClassName = '',
  delay = 0,
  animateOnMount = false,
}: {
  lines: string[]
  as?: ElementType
  className?: string
  lineClassName?: string
  delay?: number
  animateOnMount?: boolean
}) {
  const trigger = animateOnMount ? { animate: 'visible' } : { whileInView: 'visible', viewport: VIEWPORT }
  return (
    <Tag className={className}>
      <span className="sr-only">{lines.join(' ')}</span>
      <motion.span aria-hidden className="block" initial="hidden" {...trigger}>
        {lines.map((line, i) => (
          <span key={i} className={`block overflow-hidden pb-[0.08em] ${lineClassName}`}>
            <motion.span
              className="block will-change-transform"
              variants={{
                hidden: { y: '110%', rotate: 2 },
                visible: { y: '0%', rotate: 0, transition: { duration: 1.1, ease: EASE, delay: delay + i * 0.1 } },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

/** Small label + large title used at the top of most sections. */
export function SectionHeader({
  eyebrow,
  title,
  titleLines,
  text,
  tone = 'dark',
  className = '',
  align = 'left',
}: {
  eyebrow: string
  title?: string
  titleLines?: string[]
  text?: string
  tone?: 'dark' | 'light'
  className?: string
  align?: 'left' | 'center'
}) {
  const lines = titleLines ?? (title ? [title] : [])
  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-4xl ${className}`}>
      <Reveal>
        <span className={`eyebrow ${tone === 'dark' ? 'text-accent' : 'text-steel'}`}>{eyebrow}</span>
      </Reveal>
      <MaskedText lines={lines} className={`display-md mt-6 ${tone === 'dark' ? 'text-white' : 'text-navy'}`} />
      {text && (
        <Reveal delay={0.15}>
          <p className={`lead mt-6 max-w-2xl ${align === 'center' ? 'mx-auto' : ''} ${tone === 'dark' ? 'text-white/65' : 'text-navy/70'}`}>
            {text}
          </p>
        </Reveal>
      )}
    </div>
  )
}
