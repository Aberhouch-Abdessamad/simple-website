import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { SITE_ROUTES } from './src/config/routes.ts'

/**
 * Emits robots.txt and sitemap.xml at build time.
 * The sitemap needs absolute URLs, so it is only generated when
 * VITE_SITE_URL is defined (see .env.example).
 */
function seoFiles(siteUrl: string | undefined): Plugin {
  const base = siteUrl?.replace(/\/+$/, '')
  return {
    name: 'safecore-seo-files',
    apply: 'build',
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /']
      if (base) {
        robots.push('', `Sitemap: ${base}/sitemap.xml`)
        const urls = SITE_ROUTES.map(
          (route) =>
            `  <url>\n    <loc>${base}${route.path}</loc>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority.toFixed(1)}</priority>\n  </url>`,
        ).join('\n')
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        })
      } else {
        this.warn('VITE_SITE_URL is not set: sitemap.xml was not generated.')
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    plugins: [react(), tailwindcss(), seoFiles(env.VITE_SITE_URL)],
    build: {
      chunkSizeWarningLimit: 1200,
    },
  }
})
