import { About } from '../../src/views/Inner.jsx'
import { seo, JsonLd, crumbs } from '../../src/seo.jsx'
export const metadata = seo({ path: '/about', title: "About Appzeto: technology company in Indore", description: "Meet Appzeto, the Indore technology company founded by Sumit Jaiswal and Vipin Aanjana. We build websites, mobile apps, AI features and ready-to-launch platforms." })
export default function Page() { return <><JsonLd data={{ '@context': 'https://schema.org', '@type': 'AboutPage', name: 'About Appzeto', url: 'https://appzeto.com/about' }} /><About /></> }
