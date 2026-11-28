import { Services } from '../../src/views/Inner.jsx'
import { seo, JsonLd, crumbs } from '../../src/seo.jsx'
export const metadata = seo({ path: '/services', title: "Services: websites, mobile apps, AI, cloud and blockchain | Appzeto", description: "Appzeto builds websites, Android and iOS apps, AI and machine learning features, cloud and DevOps setups and blockchain solutions, plus maintenance, SEO, marketing and design." })
export default function Page() { return <><JsonLd data={crumbs([['Home', '/'], ['Services', '/services']])} /><Services /></> }
