import type { ApplicationsSection } from '../../content/types'
import { useI18n } from '../../i18n/useI18n'
import { Reveal, SectionHeader } from '../ui/Reveal'
import { Section } from '../ui/Section'

/**
 * Applications as a large editorial index. Each entry states whether it is a
 * general industry application or a confirmed deployment.
 */
export function ApplicationsGrid({ content, tone = 'light' }: { content: ApplicationsSection; tone?: 'light' | 'dark' }) {
  const { t } = useI18n()
  const light = tone === 'light'
  return (
    <Section tone={light ? 'light' : 'dark'} grid>
      <SectionHeader eyebrow={content.eyebrow} title={content.title} text={content.text} tone={light ? 'light' : 'dark'} />
      <div className={`mt-16 border-t ${light ? 'border-navy/15' : 'border-white/12'}`}>
        {content.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05}>
            <div className={`group grid gap-4 border-b py-8 md:grid-cols-[80px_1fr_1.3fr_auto] md:items-baseline md:gap-10 ${light ? 'border-navy/15' : 'border-white/12'}`}>
              <span className={`text-sm font-bold tabular-nums ${light ? 'text-steel' : 'text-accent'}`}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className={`text-2xl font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-2 ${light ? 'text-navy' : 'text-white'}`}>{item.title}</h3>
              <p className={`leading-relaxed ${light ? 'text-navy/70' : 'text-white/65'}`}>{item.text}</p>
              {item.kind && (
                <span className={`justify-self-start text-[10px] font-semibold tracking-[0.16em] whitespace-nowrap uppercase ${light ? 'text-navy/50' : 'text-white/45'}`}>
                  {item.kind === 'confirmed' ? t.common.status.confirmedDeployment : t.common.status.generalApplication}
                </span>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
