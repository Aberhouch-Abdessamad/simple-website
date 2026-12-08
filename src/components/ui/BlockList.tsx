import type { LucideIcon } from 'lucide-react'
import type { Block } from '../../content/types'
import { Reveal } from './Reveal'
import { ConfirmBadge } from './Status'

/**
 * Editorial list of numbered blocks separated by hairlines (no boxed cards).
 */
export function BlockList({
  items,
  columns = 3,
  tone = 'dark',
  icons,
  numbered = true,
}: {
  items: Block[]
  columns?: 2 | 3 | 4
  tone?: 'dark' | 'light'
  icons?: LucideIcon[]
  numbered?: boolean
}) {
  const cols = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-2 lg:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' }[columns]
  const border = tone === 'dark' ? 'border-white/12' : 'border-navy/15'
  const muted = tone === 'dark' ? 'text-white/60' : 'text-navy/70'
  const heading = tone === 'dark' ? 'text-white' : 'text-navy'

  return (
    <div className={`grid gap-x-10 ${cols}`}>
      {items.map((item, i) => {
        const Icon = icons?.[i]
        return (
          <Reveal key={item.title} delay={(i % columns) * 0.08} className={`group relative border-t ${border} pt-7 pb-10`}>
            <span className="absolute top-[-1px] left-0 h-px w-0 bg-accent transition-all duration-700 group-hover:w-full" aria-hidden />
            <div className="flex items-start justify-between gap-4">
              {numbered && <span className="tech-label">{String(i + 1).padStart(2, '0')}</span>}
              {Icon && <Icon className={`h-6 w-6 ${tone === 'dark' ? 'text-accent' : 'text-steel'}`} strokeWidth={1.4} aria-hidden />}
            </div>
            <h3 className={`mt-5 text-xl font-bold tracking-tight ${heading}`}>{item.title}</h3>
            <p className={`mt-3 leading-relaxed ${muted}`}>{item.text}</p>
            {item.status && <ConfirmBadge status={item.status} className="mt-4" />}
          </Reveal>
        )
      })}
    </div>
  )
}
