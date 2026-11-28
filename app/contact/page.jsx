import { Contact } from '../../src/views/Inner.jsx'
import { seo, JsonLd, crumbs } from '../../src/seo.jsx'
export const metadata = seo({ path: '/contact', title: "Contact Appzeto: call, WhatsApp or visit us in Indore", description: "Talk to Appzeto about your website, app or platform. Call, message us on WhatsApp, email, or visit our offices in Indore, Madhya Pradesh." })
export default function Page() { return <><JsonLd data={{ '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact Appzeto', url: 'https://appzeto.com/contact' }} /><Contact /></> }
