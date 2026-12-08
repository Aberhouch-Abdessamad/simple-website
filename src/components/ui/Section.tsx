import type { ReactNode } from 'react'

type Tone = 'dark' | 'navy' | 'light' | 'white'

const tones: Record<Tone, string> = {
  dark: 'bg-ink text-white',
  navy: 'bg-navy text-white',
  light: 'bg-mist text-navy',
  white: 'bg-white text-navy',
}

/** Page section wrapper with consistent vertical rhythm. */
export function Section({
  id,
  tone = 'dark',
  className = '',
  grid = false,
  children,
  labelledBy,
}: {
  id?: string
  tone?: Tone
  className?: string
  grid?: boolean
  children: ReactNode
  labelledBy?: string
}) {
  const gridCls = grid ? (tone === 'light' || tone === 'white' ? 'bg-grid-light' : 'bg-grid') : ''
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative scroll-mt-20 py-24 md:py-32 lg:py-40 ${tones[tone]} ${className}`}>
      {grid && <div className={`pointer-events-none absolute inset-0 ${gridCls}`} aria-hidden />}
      <div className="container-x relative">{children}</div>
    </section>
  )
}
