import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import type { Faq } from '../../content/types'
import { EASE } from '../../lib/motion'
import { Reveal } from './Reveal'

export function FaqList({ items, tone = 'dark' }: { items: Faq[]; tone?: 'dark' | 'light' }) {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()
  const border = tone === 'dark' ? 'border-white/12' : 'border-navy/15'
  const muted = tone === 'dark' ? 'text-white/65' : 'text-navy/70'

  return (
    <div className={`border-t ${border}`}>
      {items.map((item, i) => {
        const isOpen = open === i
        const panelId = `${baseId}-panel-${i}`
        const buttonId = `${baseId}-button-${i}`
        return (
          <Reveal key={i} delay={i * 0.04} className={`border-b ${border}`}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start gap-6 py-6 text-left md:py-7"
              >
                <span className="tech-label w-8 shrink-0 pt-1.5">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1 text-lg font-semibold md:text-xl">{item.q}</span>
                <span
                  className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center border transition-all duration-500 ${
                    isOpen ? 'rotate-45 border-accent bg-accent text-ink' : tone === 'dark' ? 'border-white/20' : 'border-navy/20'
                  }`}
                  aria-hidden
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1, transition: { duration: 0.5, ease: EASE } }}
                  exit={{ height: 0, opacity: 0, transition: { duration: 0.3, ease: EASE } }}
                  className="overflow-hidden"
                >
                  <p className={`max-w-3xl pb-8 pl-14 leading-relaxed ${muted}`}>{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        )
      })}
    </div>
  )
}
