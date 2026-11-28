// Page metadata in one place: a clear title, a page-specific description, the canonical address,
// and link-preview tags (Open Graph and Twitter) so shares on WhatsApp, LinkedIn and X show a card.
// Paths are relative; layout.jsx sets metadataBase to https://appzeto.com.
const OG_IMAGE = { url: '/opengraph-image', width: 1200, height: 630, alt: 'Appzeto: websites, mobile apps and ready-to-launch platforms from Indore' }
const clip = (s, n = 160) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)) + '…' }

export function seo({ path, title, description }) {
  const d = clip(description)
  return {
    title, description: d,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: 'Appzeto', locale: 'en_IN', url: path, title, description: d, images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description: d, images: [OG_IMAGE.url] },
  }
}

// Structured data (schema.org JSON-LD), rendered as a script tag that search engines read
export const JsonLd = ({ data }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
export const SITE_URL = 'https://appzeto.com'
export const crumbs = list => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: list.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path })),
})

// Search-friendly page names for services and products
export const serviceTitle = {
  website: 'Website development', 'mobile-application': 'Mobile app development', 'ai-machine-learning': 'AI and machine learning development',
  'devops-cloud': 'DevOps and cloud services', blockchain: 'Blockchain development', maintenance: 'Website and app maintenance',
  'digital-marketing': 'Digital marketing', 'seo-services': 'SEO services', 'logo-design': 'Logo design', 'graphic-design': 'Graphic design',
}
export const productTitle = {
  food: 'Food delivery app platform', taxi: 'Taxi booking app platform', quick: 'Quick commerce app platform', pharmacy: 'Pharmacy delivery app platform',
  service: 'Home services app platform', hotel: 'Hotel booking app platform', super: 'All-in-one super app platform', ai: 'AI-driven custom projects',
}
