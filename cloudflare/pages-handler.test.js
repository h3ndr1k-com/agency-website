import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { createPagesHandler } from './pages-handler.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const vercelConfig = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'));

function assets(map) {
    return {
        async fetch(request) {
            const url = new URL(request.url);
            let body = map[url.pathname];
            // Cloudflare Pages pretty-URL behavior: /foo can resolve to foo.html.
            if (body == null && !url.pathname.split('/').pop().includes('.')) {
                body = map[`${url.pathname}.html`];
            }
            if (body == null) return new Response('missing', { status: 404 });
            return new Response(request.method === 'HEAD' ? null : body, {
                status: 200,
                headers: { 'Content-Type': url.pathname.endsWith('.html') || map[`${url.pathname}.html`] ? 'text/html; charset=utf-8' : 'text/plain' },
            });
        },
    };
}

const FILES = {
    '/index.html': '<html>home</html>',
    '/services/index.html': '<html>services</html>',
    '/about/index.html': '<html>about</html>',
    '/404.html': '<html>custom-404</html>',
    '/brand/brand-kit.html': '<html>brand-kit</html>',
    '/brand/icon.svg': '<svg></svg>',
    '/index.html/': null,
};

const handler = createPagesHandler(vercelConfig);
const env = { ASSETS: assets(FILES) };

test('pretty routes resolve without adding a trailing slash', async () => {
    const response = await handler.fetch(new Request('https://www.corefix.app/services'), env);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), '<html>services</html>');
});

test('trailing slash is stripped with 308 and query preserved', async () => {
    const response = await handler.fetch(new Request('https://www.corefix.app/services/?utm=1'), env);
    assert.equal(response.status, 308);
    assert.equal(response.headers.get('Location'), '/services?utm=1');
});

test('extensionless aliases of .html files 404 like Vercel', async () => {
    for (const path of ['/index', '/brand/brand-kit', '/services/index']) {
        const response = await handler.fetch(new Request(`https://www.corefix.app${path}`), env);
        assert.equal(response.status, 404, path);
    }
});

test('duplicate slashes cannot open-redirect off site', async () => {
    const response = await handler.fetch(new Request('https://www.corefix.app//evil.com/'), env);
    assert.equal(response.status, 308);
    assert.equal(response.headers.get('Location'), '/evil.com/');
});

test('.html aliases that Vercel 404s stay 404, real .html files still serve', async () => {
    const missing = await handler.fetch(new Request('https://www.corefix.app/services.html'), env);
    assert.equal(missing.status, 404);
    assert.equal(await missing.text(), '<html>custom-404</html>');

    const indexHtml = await handler.fetch(new Request('https://www.corefix.app/index.html'), env);
    assert.equal(indexHtml.status, 200);

    const nested = await handler.fetch(new Request('https://www.corefix.app/services/index.html'), env);
    assert.equal(nested.status, 200);
});

test('/404.html and unknown paths return HTTP 404 with the custom page', async () => {
    for (const path of ['/404.html', '/this-does-not-exist']) {
        const response = await handler.fetch(new Request(`https://www.corefix.app${path}`), env);
        assert.equal(response.status, 404, path);
        assert.equal(await response.text(), '<html>custom-404</html>', path);
        assert.equal(response.headers.get('X-Robots-Tag'), 'noindex, nofollow', path);
    }
});

test('brand assets get the vercel.json noindex header', async () => {
    const kit = await handler.fetch(new Request('https://www.corefix.app/brand/brand-kit.html'), env);
    assert.equal(kit.status, 200);
    assert.equal(kit.headers.get('X-Robots-Tag'), 'noindex, nofollow');

    const icon = await handler.fetch(new Request('https://www.corefix.app/brand/icon.svg'), env);
    assert.equal(icon.status, 200);
    assert.equal(icon.headers.get('X-Robots-Tag'), 'noindex, nofollow');
});

test('Pages control files are not served as public assets', async () => {
    const response = await handler.fetch(new Request('https://www.corefix.app/_worker.js'), env);
    assert.equal(response.status, 404);
    assert.equal(await response.text(), '<html>custom-404</html>');
});

test('legacy redirects still fire after slash stripping', async () => {
    const book = await handler.fetch(new Request('https://www.corefix.app/book?x=1'), env);
    assert.equal(book.status, 301);
    assert.equal(book.headers.get('Location'), '/?x=1');

    const nested = await handler.fetch(new Request('https://www.corefix.app/services/voice-agent/foo'), env);
    assert.equal(nested.status, 301);
    assert.equal(nested.headers.get('Location'), '/services');
});
