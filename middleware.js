/**
 * Scoped Edge Middleware: only /404.html.
 * Static dist/404.html would otherwise be served as HTTP 200 (filesystem beats rewrites).
 * Body comes from the prerendered snapshot (not-found-html.js), not a same-origin fetch,
 * so SSO-protected previews still get the CoreFix 404 document.
 * No other paths are matched or modified.
 */
import { NOT_FOUND_HTML } from './not-found-html.js';

export const config = {
    matcher: '/404.html',
};

export default function middleware() {
    return new Response(NOT_FOUND_HTML, {
        status: 404,
        headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex, nofollow',
            'Cache-Control': 'public, max-age=0, must-revalidate',
        },
    });
}
