import { Gallery } from '../../src/views/Gallery.jsx'
import { gallery, galleryCategories } from '../../src/server/db.js'
import { ensureSeed } from '../../src/server/gallery.js'
import { seo } from '../../src/seo.jsx'

export const metadata = seo({ path: '/gallery', title: 'Life at Appzeto: team photos and celebrations', description: 'Moments from the Appzeto team in Indore: Diwali, Garba, Ganesh Chaturthi, birthdays and everyday life at the office.' })
// Albums change from the admin; read them on each request
export const dynamic = 'force-dynamic'

async function albums() {
  try {
    await ensureSeed()
    const [categories, photos] = await Promise.all([
      (await galleryCategories()).find({}).sort({ order: 1, name: 1 }).toArray(),
      (await gallery()).find({}).sort({ sortOrder: 1, createdAt: -1 }).toArray(),
    ])
    return JSON.parse(JSON.stringify({ categories, photos }))
  } catch { return null }
}

export default async function Page() {
  return <Gallery initial={await albums()} />
}
