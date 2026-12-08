import { ArrowUpRight, Clock, Globe, Mail, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { company } from '../content/company'
import { useI18n } from '../i18n/useI18n'
import { InquiryForm } from '../components/forms/InquiryForm'
import { PageHero } from '../components/sections/PageHero'
import { BlueprintFallback } from '../components/three/BlueprintFallback'
import { SceneMount } from '../components/three/SceneMount'
import { ShowcaseScene } from '../components/three/scenes'
import { Reveal, SectionHeader } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { Seo } from '../components/ui/Seo'
import { Placeholder } from '../components/ui/Status'

function InfoRow({ icon: Icon, label, children }: { icon: typeof Mail; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-5 border-b border-white/12 py-6">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15">
        <Icon className="h-4 w-4 text-accent" aria-hidden />
      </span>
      <div>
        <dt className="tech-label">{label}</dt>
        <dd className="mt-2 text-white/85">{children}</dd>
      </div>
    </div>
  )
}

export default function ContactPage() {
  const { t, lang } = useI18n()
  const p = t.contact
  const ci = t.common.contactInfo

  return (
    <>
      <Seo {...p.seo} />
      <PageHero
        size="tall"
        eyebrow={p.hero.eyebrow}
        titleLines={p.hero.titleLines}
        text={p.hero.text}
        visual={
          <SceneMount className="h-full w-full" fallback={<BlueprintFallback model="generic" />} label={p.hero.title}>
            <ShowcaseScene model="core" align="right" />
          </SceneMount>
        }
      />

      <Section tone="navy" grid>
        <div className="grid gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          {/* Contact information */}
          <div>
            <SectionHeader eyebrow={p.info.eyebrow} title={p.info.title} />
            <Reveal delay={0.1}>
              <dl className="mt-10 border-t border-white/12">
                <InfoRow icon={MapPin} label={ci.address}>
                  {company.address ? <address className="not-italic">{company.address}</address> : <Placeholder />}
                </InfoRow>
                <InfoRow icon={Mail} label={ci.email}>
                  {company.email ? (
                    <a href={`mailto:${company.email}`} className="hover:text-accent">
                      {company.email}
                    </a>
                  ) : (
                    <Placeholder />
                  )}
                </InfoRow>
                <InfoRow icon={Phone} label={ci.phone}>
                  {company.phone ? (
                    <a href={`tel:${company.phone.replace(/\s+/g, '')}`} className="hover:text-accent">
                      {company.phone}
                    </a>
                  ) : (
                    <Placeholder />
                  )}
                </InfoRow>
                <InfoRow icon={Clock} label={ci.hours}>
                  {company.hours ? company.hours[lang] : <Placeholder />}
                </InfoRow>
                <InfoRow icon={Globe} label={ci.social}>
                  <span className="flex flex-wrap gap-x-5 gap-y-2">
                    {company.social.map((s) =>
                      s.url ? (
                        <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                          {s.name}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                        </a>
                      ) : (
                        <span key={s.name} className="text-white/45">
                          {s.name} · <span className="text-xs">{t.common.status.placeholder}</span>
                        </span>
                      ),
                    )}
                  </span>
                </InfoRow>
              </dl>
            </Reveal>

            {/* Next steps */}
            <Reveal delay={0.2}>
              <div className="mt-16">
                <span className="eyebrow text-accent">{p.next.eyebrow}</span>
                <h2 className="mt-5 text-2xl font-bold">{p.next.title}</h2>
                <ol className="mt-8 space-y-6">
                  {p.next.steps.map((s, i) => (
                    <li key={s.title} className="grid grid-cols-[36px_1fr] gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-accent text-[11px] font-bold text-accent">{i + 1}</span>
                      <div>
                        <h3 className="font-semibold">{s.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-white/60">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <div>
            <SectionHeader eyebrow={p.form.eyebrow} title={p.form.title} text={p.form.text} />
            <Reveal delay={0.1} className="mt-12">
              <InquiryForm source="contact" />
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  )
}
