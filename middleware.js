/**
 * Scoped Edge Middleware: only /404.html.
 * Static dist/404.html would otherwise be served as HTTP 200 (filesystem beats rewrites).
 * This path alone is forced to 404 with the same body as /api/html-404.
 * No other paths are matched or modified.
 */
export const config = {
    matcher: '/404.html',
};

export default async function middleware(request) {
    const apiUrl = new URL('/api/html-404', request.url);
    let body = '';
    try {
        const upstream = await fetch(apiUrl, {
            headers: { accept: 'text/html' },
            cache: 'no-store',
        });
        body = await upstream.text();
    } catch {
        body =
            '<!doctype html><html lang="en"><head><meta charset="UTF-8" /><meta name="robots" content="noindex, nofollow" /><title>Page not found | CoreFix</title></head><body><h1>Page not found</h1><p><a href="/">Home</a></p></body></html>';
    }

    return new Response(body, {
        status: 404,
        headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex, nofollow',
            'Cache-Control': 'public, max-age=0, must-revalidate',
        },
    });
}
