/** Shared head rewrites so prerender and tests use the same og:type rule. */
export function applyOgType(html, ogType) {
    const type = ogType || 'website';
    if (!/property="og:type" content="/.test(html)) {
        return html.replace('</head>', `  <meta property="og:type" content="${type}" />\n</head>`);
    }
    return html.replace(/property="og:type" content="[^"]*"/, `property="og:type" content="${type}"`);
}
