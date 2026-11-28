import { Projects } from '../../src/views/Inner.jsx'
import { seo } from '../../src/seo.jsx'
export const metadata = seo({ path: '/projects', title: "Our work: apps and websites we have built | Appzeto", description: "See apps and websites Appzeto has designed and built for businesses, from delivery and booking apps to company websites." })
export default function Page() { return <><Projects /></> }
