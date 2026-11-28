import { SITE } from './site-url.js'
import { products, allServices } from '../src/data.js'

// Every public page, so search engines find the new site quickly
export default function sitemap() {
  const at = new Date()
  const page = (path, priority, changeFrequency = 'monthly') => ({ url: `${SITE}${path}`, lastModified: at, changeFrequency, priority })
  return [
    page('', 1, 'weekly'),
    page('/products', .9, 'weekly'),
    ...products.map(p => page(p.path, .9)),
    page('/services', .8),
    ...allServices.map(v => page(`/services/${v.slug}`, .7)),
    page('/services/web-app', .7),
    page('/projects', .7),
    page('/about', .7),
    page('/contact', .8),
    page('/apply-now', .6, 'weekly'),
    page('/channel-partners', .5),
    page('/gallery', .5),
    page('/blogs', .4),
    page('/privacy-policy', .2, 'yearly'),
  ].filter((p, i, all) => all.findIndex(q => q.url === p.url) === i)
}
