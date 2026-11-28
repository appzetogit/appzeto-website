import { ServiceRoute } from '../../../src/routes.jsx'
// The page itself is empty; this layout survives moves between services.
export default function Layout({ children }) { return <>{children}<ServiceRoute /></> }
