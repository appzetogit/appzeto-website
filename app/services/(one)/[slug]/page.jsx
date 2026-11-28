import { allServices } from '../../../../src/data.js'
import { seo, JsonLd, crumbs, serviceTitle, SITE_URL } from '../../../../src/seo.jsx'
export const dynamicParams = false
export const generateStaticParams = () => allServices.map(v => ({ slug: v.slug }))
const find = async params => { const { slug } = await params; return allServices.find(v => v.slug === slug) }
export async function generateMetadata({ params }) {
  const v = await find(params)
  return seo({ path: `/services/${v.slug}`, title: `${serviceTitle[v.slug] || v.name} | Appzeto, Indore`, description: v.text })
}
// The page itself is drawn by the (one) layout; this adds what search engines read
export default async function Page({ params }) {
  const v = await find(params), url = `${SITE_URL}/services/${v.slug}`
  return <>
    <JsonLd data={crumbs([['Home', '/'], ['Services', '/services'], [v.name, `/services/${v.slug}`]])} />
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: serviceTitle[v.slug] || v.name, description: v.text, url, provider: { '@type': 'Organization', name: 'Appzeto', url: SITE_URL }, areaServed: 'IN' }} />
    {v.faqs && <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: v.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }} />}
  </>
}
