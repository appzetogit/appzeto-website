// Server mode (for the lead API and /admin). Public pages are still pre-rendered at build time.
// `standalone` bundles only what the server needs, for pm2 on the VPS.
export default {
  output: 'standalone',
  images: { unoptimized: true },
  // The Vite app didn't run under StrictMode; keep effects running once in dev too.
  reactStrictMode: false,
  poweredByHeader: false,
  serverExternalPackages: ['mongodb', 'mongodb-memory-server'],
  // The dev-only database never ships
  outputFileTracingExcludes: { '*': ['node_modules/mongodb-memory-server*/**', '.data/**', '.env*'] },
  // Addresses from the old appzeto.com, so Google links and bookmarks land on the right page (308 = permanent)
  async redirects() {
    const move = (source, destination) => ({ source, destination, permanent: true })
    return [
      { source: '/:path*', has: [{ type: 'host', value: 'www.appzeto.com' }], destination: 'https://appzeto.com/:path*', permanent: true },
      move('/services/web-development', '/services/website'),
      move('/services/mobile-apps', '/services/mobile-application'),
      move('/services/ai-solutions', '/services/ai-machine-learning'),
      move('/services/cloud-devops', '/services/devops-cloud'),
      move('/services/custom-software', '/services'),
      move('/services/web-app', '/services'),
      move('/services/cyber-security', '/services'),
      move('/services/ui-ux-design', '/services'),
      // No startup package any more: the ready-to-launch apps are the closest thing
      ...["/startup-package", "/startup-packages", "/startup", "/packages", "/package", "/pricing", "/plans"].map(p => move(p, "/products")),
      move("/our-work", "/projects"),
      // The real blog posts from the old WordPress site (24-25 April and 27 December 2023).
      // Everything else under dated addresses was spam and is answered "410 Gone" in proxy.js.
      move("/2023/04/25/5-key-steps-to-building-a-successful-startup", "/products"),
      move("/2023/12/27/off-page-seo-services", "/services/seo-services"),
      move("/2023/12/27/seo-friendly-website", "/services/seo-services"),
      move("/2023/04/24/:slug", "/blogs"),
      move("/2023/04/25/:slug", "/blogs"),
      move("/2023/12/27/:slug", "/blogs"),
      move('/appzeto-multivendor', '/appzeto-all-in-one'),
      move('/appzeto-hospital', '/products'),
      move('/projects/:slug+', '/projects'),
      move('/project/:slug*', '/projects'),
      move('/blogs/:slug+', '/blogs'),
      move('/offices/:slug*', '/contact'),
      move('/team', '/about'),
      move('/demo', '/contact'),
      move('/chit-chat', '/contact'),
      move('/login', '/admin/login'),
      move('/hr', '/admin/login'),
      move('/admin/signup', '/admin/login'),
    ]
  },
  async headers() {
    return [
      // Only appzeto.com itself goes into search results; test and preview addresses stay out
      { source: '/:path*', missing: [{ type: 'host', value: '(www\\.)?appzeto\\.com' }], headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'no-store' }] },
      { source: '/api/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }, { key: 'Cache-Control', value: 'no-store' }] }]
  },
}
