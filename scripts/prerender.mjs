#!/usr/bin/env node
/**
 * Post-build prerender: renderToString real route components so hydrateRoot matches.
 * Also writes unique head tags, www canonicals, and JSON-LD.
 */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createServer } from 'vite';
import { applyOgType } from './head-tags.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const dist = join(root, 'dist');

const seoMod = await import(pathToFileURL(join(root, 'src/seo.js')).href);
const {
    PRERENDER_PATHS,
    SITE,
    OG_IMAGE,
    canonicalFor,
    ogImageFor,
    jsonLdForPath,
    ROUTES,
} = seoMod;

const template = readFileSync(join(dist, 'index.html'), 'utf8');

const vite = await createServer({
    root,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
});

let render;
try {
    const mod = await vite.ssrLoadModule('/src/entry-server.jsx');
    render = mod.render;
} catch (err) {
    await vite.close();
    console.error('SSR load failed:', err);
    process.exit(1);
}

function applyHead(html, path, body) {
    const meta = ROUTES[path] || ROUTES['/404'];
    const is404 = path === '/404' || meta.path === '/404';
    const jsonLd = is404 ? [] : jsonLdForPath(path);
    const ogImage = is404 ? OG_IMAGE : ogImageFor(path);
    const robots = meta.noindex ? '\n  <meta name="robots" content="noindex, nofollow" />' : '';

    const jsonLdTags = (Array.isArray(jsonLd) ? jsonLd : [jsonLd])
        .filter(Boolean)
        .map(
            (block) =>
                `  <script type="application/ld+json" data-corefix-jsonld="1">${JSON.stringify(block)}</script>`
        )
        .join('\n');

    let out = html;
    out = out.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
    out = out.replace(
        /<meta name="description" content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${escapeAttr(meta.description)}" />`
    );

    if (is404) {
        out = out.replace(/<link rel="canonical" href="[^"]*"\s*\/?>\s*/g, '');
        out = out.replace(/\s*<meta property="og:url" content="[^"]*"\s*\/?>/g, '');
    } else {
        const canonical = canonicalFor(meta.path);
        out = out.replace(
            /<link rel="canonical" href="[^"]*"\s*\/?>/,
            `<link rel="canonical" href="${canonical}" />`
        );
        out = out.replace(/property="og:url" content="[^"]*"/, `property="og:url" content="${canonical}"`);
    }

    out = applyOgType(out, meta.ogType);
    out = out.replace(/property="og:title" content="[^"]*"/, `property="og:title" content="${escapeAttr(meta.title)}"`);
    out = out.replace(
        /property="og:description" content="[^"]*"/,
        `property="og:description" content="${escapeAttr(meta.description)}"`
    );
    out = out.replace(/property="og:image" content="[^"]*"/, `property="og:image" content="${ogImage}"`);
    out = out.replace(/name="twitter:title" content="[^"]*"/, `name="twitter:title" content="${escapeAttr(meta.title)}"`);
    out = out.replace(
        /name="twitter:description" content="[^"]*"/,
        `name="twitter:description" content="${escapeAttr(meta.description)}"`
    );
    out = out.replace(/name="twitter:image" content="[^"]*"/, `name="twitter:image" content="${ogImage}"`);

    out = out.replace('</head>', `${robots}\n${jsonLdTags}\n</head>`);
    out = out.replace(/<div id="root"><\/div>/, `<div id="root">${body}</div>`);
    return out;
}

function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escapeAttr(s) {
    return escapeHtml(s).replace(/"/g, '&quot;');
}

function fileForPath(path) {
    if (path === '/') return 'index.html';
    if (path === '/404') return '404.html';
    return `${path.replace(/^\//, '')}/index.html`;
}

function writeRoute(path) {
    const body = render(path === '/404' ? '/404' : path);
    const html = applyHead(template, path, body);
    const fileRel = fileForPath(path);
    const outPath = join(dist, fileRel);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, html);
    console.log('prerender', path, '→', fileRel, `(${body.length} chars)`);
}

try {
    for (const path of PRERENDER_PATHS) writeRoute(path);
} finally {
    await vite.close();
}

for (const f of ['robots.txt', 'sitemap.xml']) {
    const src = join(root, 'public', f);
    if (existsSync(src)) copyFileSync(src, join(dist, f));
}

// Body for /api/html-404 and Edge middleware so /404.html can return HTTP 404 on Vercel.
const notFoundSrc = join(dist, '404.html');
const notFoundApi = join(root, 'api', '_not-found.html');
const notFoundJs = join(root, 'not-found-html.js');
if (existsSync(notFoundSrc)) {
    copyFileSync(notFoundSrc, notFoundApi);
    const html = readFileSync(notFoundSrc, 'utf8');
    writeFileSync(notFoundJs, `/** Auto-generated by scripts/prerender.mjs. Do not edit. */\nexport const NOT_FOUND_HTML = ${JSON.stringify(html)};\n`);
    console.log('copied 404 body → api/_not-found.html + not-found-html.js');
}

console.log('Prerender complete. Site:', SITE);
