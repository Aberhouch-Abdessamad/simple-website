/** Centralised access to environment configuration. Never read import.meta.env elsewhere. */
function clean(value: string | undefined): string | null {
  const v = value?.trim()
  return v ? v.replace(/\/+$/, '') : null
}

export const env = {
  apiBaseUrl: clean(import.meta.env.VITE_API_BASE_URL),
  siteUrl: clean(import.meta.env.VITE_SITE_URL),
} as const
