import { Blogs } from '../../src/views/Inner.jsx'
import { seo } from '../../src/seo.jsx'
export const metadata = seo({ path: '/blogs', title: "Blog | Appzeto", description: "Articles from Appzeto on building websites, mobile apps and ready-to-launch platforms for your business." })
export default function Page() { return <><Blogs /></> }
