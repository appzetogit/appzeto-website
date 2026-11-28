import { Products } from '../../src/views/Inner.jsx'
import { seo, JsonLd, crumbs } from '../../src/seo.jsx'
export const metadata = seo({ path: '/products', title: "Ready-to-launch app platforms | Appzeto", description: "Launch your own food delivery, taxi, quick commerce, pharmacy, home services, hotel booking or all-in-one app with Appzeto’s ready-made platforms, with source code and support." })
export default function Page() { return <><JsonLd data={crumbs([['Home', '/'], ['Products', '/products']])} /><Products /></> }
