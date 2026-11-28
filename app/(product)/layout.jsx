import { ProductRoute } from '../../src/routes.jsx'
// The page itself is empty; this layout survives moves between products.
export default function Layout({ children }) { return <>{children}<ProductRoute /></> }
