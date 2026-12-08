import { ROUTES } from '../config/routes'
import { useI18n } from '../i18n/useI18n'
import { Button } from '../components/ui/Button'
import { MaskedText } from '../components/ui/Reveal'
import { Seo } from '../components/ui/Seo'

export default function NotFoundPage() {
  const { t } = useI18n()
  const n = t.common.notFound
  return (
    <>
      <Seo title={n.title} description={n.description} />
      <meta name="robots" content="noindex" />
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink">
        <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden />
        <div className="container-x relative">
          <span className="tech-label">ERR — 404</span>
          <MaskedText as="h1" lines={[n.heading]} animateOnMount className="display-xl mt-6" />
          <p className="lead mt-8 max-w-xl text-white/65">{n.text}</p>
          <Button to={ROUTES.home} className="mt-10">
            {n.cta}
          </Button>
        </div>
      </section>
    </>
  )
}
