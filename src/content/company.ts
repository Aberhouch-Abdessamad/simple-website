/**
 * Company contact data — language independent.
 *
 * EDIT THIS FILE with SAFECORE's real information. Any value left as `null`
 * is displayed on the site as a clearly marked placeholder (never as a fake
 * address, phone number or social account). Social links with `url: null`
 * are rendered as non-clickable placeholders.
 */
export interface CompanyInfo {
  address: string | null
  email: string | null
  phone: string | null
  /** Free text, e.g. "Mon–Fri, 08:30–17:30 (CET)" */
  hours: { en: string; fr: string } | null
  social: { name: string; url: string | null }[]
}

export const company: CompanyInfo = {
  address: null,
  email: null,
  phone: null,
  hours: null,
  social: [
    { name: 'LinkedIn', url: null },
    { name: 'YouTube', url: null },
  ],
}
