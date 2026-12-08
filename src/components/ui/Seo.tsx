import { useLocation } from 'react-router-dom'
import { env } from '../../config/env'
import type { Seo as SeoData } from '../../content/types'
import { useI18n } from '../../i18n/useI18n'

/**
 * Per-page metadata. React 19 hoists <title>, <meta> and <link> into <head>.
 */
export function Seo({ title, description }: SeoData) {
  const { lang } = useI18n()
  const { pathname } = useLocation()
  const url = env.siteUrl ? `${env.siteUrl}${pathname === '/' ? '/' : pathname}` : undefined

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="SAFECORE" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content={lang === 'fr' ? 'fr_FR' : 'en_GB'} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {url && <meta property="og:url" content={url} />}
      {url && <link rel="canonical" href={url} />}
    </>
  )
}
