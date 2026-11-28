import { products } from '../../../src/data.js'
import { seo, JsonLd, crumbs, productTitle, SITE_URL } from '../../../src/seo.jsx'
export const dynamicParams = false
export const generateStaticParams = () => products.map(p => ({ product: p.path.slice(1) }))
const find = async params => { const { product } = await params; return products.find(p => p.path === '/' + product) }
export async function generateMetadata({ params }) {
  const p = await find(params)
  return seo({ path: p.path, title: `${p.name}: ${productTitle[p.id] || p.short} | Appzeto`, description: `${p.line} ${p.intro}` })
}
// The page itself is drawn by the (product) layout; this adds what search engines read
export default async function Page({ params }) {
  const p = await find(params)
  return <>
    <JsonLd data={crumbs([['Home', '/'], ['Products', '/products'], [p.name, p.path]])} />
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: p.name, serviceType: productTitle[p.id] || p.short, description: `${p.line} ${p.intro}`, url: SITE_URL + p.path, provider: { '@type': 'Organization', name: 'Appzeto', url: SITE_URL }, areaServed: 'IN' }} />
  </>
}
