import '../src/fonts.css'
import '@fontsource/baloo-2/devanagari-800.css'
import '@fontsource/mukta/devanagari-400.css'
import '@fontsource/noto-serif/latin-700-italic.css'
import '../src/styles.css'
import '../src/motion.css'
import '../src/water.css'
import '../src/screens.css'
import App from '../src/App.jsx'
import { getSite, siteForPages } from '../src/server/settings.js'
import { JsonLd, SITE_URL } from '../src/seo.jsx'

// Who we are, for search engines: the company, its offices, phones and founders
const org = s => ({
  '@context': 'https://schema.org', '@type': 'Organization', '@id': SITE_URL + '/#org', name: 'Appzeto', legalName: s.legalName, url: SITE_URL, logo: SITE_URL + '/icon.svg',
  email: s.email, telephone: s.phones?.[0]?.href?.replace('tel:', ''),
  founder: [{ '@type': 'Person', name: 'Sumit Jaiswal' }, { '@type': 'Person', name: 'Vipin Aanjana' }],
  address: String(s.address || '').split(/\n+/).filter(Boolean).map(line => ({ '@type': 'PostalAddress', streetAddress: line, addressLocality: 'Indore', addressRegion: 'Madhya Pradesh', addressCountry: 'IN' })),
  contactPoint: (s.phones || []).map(p => ({ '@type': 'ContactPoint', telephone: p.href.replace('tel:', ''), contactType: 'sales', areaServed: 'IN', availableLanguage: ['en', 'hi'] })),
})
const website = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Appzeto', url: SITE_URL, publisher: { '@id': SITE_URL + '/#org' } }

// Contact details come from admin › Settings; pages refresh when they're saved (and at least hourly)
export const revalidate = 3600

export const metadata = {
  metadataBase: new URL('https://appzeto.com'),
  title: 'Appzeto | Websites, apps and ready-to-launch platforms',
  description: 'Appzeto designs and builds websites, mobile apps and food, taxi, quick commerce, pharmacy, home services, hotel and all-in-one apps from Indore.',
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Appzeto', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
}
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#F3FAF8', colorScheme: 'light only' }

// Runs before first paint: marks JS as on, and starts the opening unless motion is reduced.
const boot = "var d=document.documentElement;d.classList.add('js');var s;try{s=sessionStorage.getItem('az_open');sessionStorage.setItem('az_open','1')}catch(e){}if(s)d.classList.add('seen');else if(location.pathname.indexOf('/admin')!==0&&!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('opening')"

// The fonts the first screen uses; preloaded so text does not redraw after the first paint
const FONTS = ['baloo-2-latin-800', 'baloo-2-latin-700', 'mukta-latin-400', 'mukta-latin-600']

export default async function RootLayout({ children }) {
  const site = siteForPages(await getSite())
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: boot }} />{FONTS.map(f => <link key={f} rel="preload" as="font" type="font/woff2" href={`/fonts/${f}-normal.woff2`} crossOrigin="anonymous" />)}</head>
    <body><JsonLd data={org(site)} /><JsonLd data={website} /><div id="root"><App site={site}>{children}</App></div></body>
  </html>
}
