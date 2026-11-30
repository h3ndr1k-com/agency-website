/**
 * Force HTTP 404 for /404.html (rewritten here from vercel.json).
 * Body is the prerendered not-found page, copied to api/_not-found.html at build time.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const FALLBACK = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Page not found | CoreFix</title>
</head>
<body>
  <h1>Page not found</h1>
  <p>That URL is not part of CoreFix.</p>
  <p><a href="/">Home</a> · <a href="https://cal.com/corefix.ai/30min">Book your free 30-min AI interview</a></p>
</body>
</html>`;

function loadBody() {
    const candidates = [
        join(__dirname, '_not-found.html'),
        join(process.cwd(), 'api', '_not-found.html'),
        join(process.cwd(), '404.html'),
        join(process.cwd(), 'dist', '404.html'),
    ];
    for (const path of candidates) {
        try {
            if (existsSync(path)) return readFileSync(path, 'utf8');
        } catch {
            /* try next */
        }
    }
    return FALLBACK;
}

export default function handler(req, res) {
    if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
        res.statusCode = 405;
        res.setHeader('Allow', 'GET, HEAD');
        res.end();
        return;
    }

    const body = loadBody();
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    if (req.method === 'HEAD') {
        res.end();
        return;
    }
    res.end(body);
}
