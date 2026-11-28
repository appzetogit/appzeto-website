import Home from '../src/views/Home.jsx'
import { seo } from '../src/seo.jsx'
export const metadata = seo({ path: '/', title: 'Appzeto | Websites, apps and ready-to-launch platforms', description: 'Appzeto designs and builds websites, mobile apps and AI features, and ready-to-launch food delivery, taxi, quick commerce, pharmacy, home services, hotel and all-in-one apps, from Indore.' })
export default function Page() { return <Home /> }
