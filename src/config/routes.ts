/**
 * Single source of truth for public routes.
 * Kept free of imports so it can also be used by vite.config.ts (sitemap).
 */
export const ROUTES = {
  home: '/',
  solutions: '/solutions',
  fire: '/solutions/fire-hydrant-protection',
  microwave: '/solutions/microwave-components',
  leak: '/solutions/leak-detection',
  industries: '/industries',
  about: '/about',
  contact: '/contact',
} as const

export type RouteKey = keyof typeof ROUTES

export const SITE_ROUTES: { path: string; changefreq: 'weekly' | 'monthly'; priority: number }[] = [
  { path: ROUTES.home, changefreq: 'weekly', priority: 1 },
  { path: ROUTES.solutions, changefreq: 'monthly', priority: 0.9 },
  { path: ROUTES.fire, changefreq: 'monthly', priority: 0.9 },
  { path: ROUTES.microwave, changefreq: 'monthly', priority: 0.9 },
  { path: ROUTES.leak, changefreq: 'monthly', priority: 0.9 },
  { path: ROUTES.industries, changefreq: 'monthly', priority: 0.8 },
  { path: ROUTES.about, changefreq: 'monthly', priority: 0.7 },
  { path: ROUTES.contact, changefreq: 'monthly', priority: 0.7 },
]
