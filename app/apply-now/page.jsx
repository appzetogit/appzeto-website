import Careers from '../../src/views/Careers.jsx'
import { openList } from '../../src/server/openings.js'
import { lifePhotos } from '../../src/server/gallery.js'

import { seo } from '../../src/seo.jsx'
export const metadata = seo({ path: '/apply-now', title: 'Careers at Appzeto: jobs and internships in Indore', description: 'Open roles and internships at Appzeto in Indore. Build food delivery, taxi, quick commerce and AI apps used by businesses across India, and apply in three quick steps.' })
// Openings change from the admin; read them on each request
export const dynamic = 'force-dynamic'

// Google Jobs listing data for each open role
const posting = o => ({
  '@context': 'https://schema.org', '@type': 'JobPosting', title: o.title,
  description: [o.summary, ...o.responsibilities, ...o.requirements].filter(Boolean).map(x => `<p>${x.replace(/</g, '&lt;')}</p>`).join('') || o.title,
  datePosted: new Date(o.posted || Date.now()).toISOString().slice(0, 10),
  employmentType: { 'Full-time': 'FULL_TIME', 'Part-time': 'PART_TIME', Internship: 'INTERN', Contract: 'CONTRACTOR' }[o.type] || 'FULL_TIME',
  hiringOrganization: { '@type': 'Organization', name: 'Appzeto', sameAs: 'https://appzeto.com' },
  jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: 'Indore', addressRegion: 'Madhya Pradesh', addressCountry: 'IN' } },
  ...(o.experience ? { experienceRequirements: o.experience } : {}),
  ...(o.skills.length ? { skills: o.skills.join(', ') } : {}),
})

// Local preview only: /apply-now?demo=1 shows two sample roles so the layout can be checked
const demo = [
  { id: 'd1', title: 'React Native Developer', department: 'Mobile', type: 'Full-time', experience: '1 to 3 years', location: 'Indore', salary: '', openings: 2, skills: ['React Native', 'JavaScript', 'REST APIs'], summary: 'Build and ship features in our delivery and ride apps.', responsibilities: ['Build new screens and features', 'Fix bugs and improve speed'], requirements: ['A published app or solid project', 'Good JavaScript'], posted: Date.now() },
  { id: 'd2', title: 'UI Design Intern', department: 'Design', type: 'Internship', experience: 'Fresher', location: 'Indore', salary: '', openings: 1, skills: ['Figma'], summary: '', responsibilities: [], requirements: [], posted: Date.now() },
]

export default async function Page({ searchParams }) {
  const q = await searchParams
  const [real, photos] = await Promise.all([openList(), lifePhotos()])
  const openings = process.env.NODE_ENV !== 'production' && q?.demo ? demo : real
  return <>
    {real.map(o => <script key={o.id} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(posting(o)).replace(/</g, '\u003c') }} />)}
    <Careers openings={openings} photos={photos} />
  </>
}
