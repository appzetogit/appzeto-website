import { SITE } from './site-url.js'

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  }
}
