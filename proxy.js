import { NextResponse } from 'next/server'

// appzeto.com used to be a WordPress site that was hacked and filled with spam posts
// (casino and betting pages under /2022/10/..., plus WordPress archive and login paths).
// Answering "410 Gone" tells search engines those pages are deleted for good, so they drop them quickly.
export function proxy() {
  return new NextResponse('This page has been permanently removed.', {
    status: 410,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'public, max-age=86400' },
  })
}

export const config = {
  matcher: [
    '/:year(19[0-9][0-9]|20[0-9][0-9])',
    '/:year(19[0-9][0-9]|20[0-9][0-9])/:path*',
    '/:old(category|tag|author|feed|comments|page|wp-admin|wp-content|wp-includes|wp-json|wp-login.php|xmlrpc.php)/:path*',
    '/:old(wp-login.php|xmlrpc.php|wp-cron.php)',
    // WordPress short links such as /?p=123
    { source: '/', has: [{ type: 'query', key: 'p' }] },
    { source: '/', has: [{ type: 'query', key: 'page_id' }] },
    { source: '/', has: [{ type: 'query', key: 'cat' }] },
  ],
}
