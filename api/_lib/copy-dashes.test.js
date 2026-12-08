import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { findCopyIssues, pngSize, scanSiteCopy } from '../../scripts/check-copy-dashes.mjs';
import { applyOgType } from '../../scripts/head-tags.mjs';
import { CAL_URL, CTA_LABEL, jsonLdForPath, personJsonLd, ROUTES } from '../../src/seo.js';

test('flags an em dash, an en dash, and a spaced hyphen in copy', () => {
    assert.equal(findCopyIssues('const label = "See this — now";', '.js').some((hit) => hit.rule === 'em dash'), true);
    assert.equal(findCopyIssues("const label = 'Range 1–3';", '.js').some((hit) => hit.rule === 'en dash'), true);
    assert.equal(findCopyIssues('const label = "Step one - step two";', '.js').some((hit) => hit.rule === 'spaced hyphen'), true);
    assert.equal(findCopyIssues('const label = "AI-ready, 20 minute";', '.js').length, 0);
    assert.equal(findCopyIssues('const n = steps.length - 1;', '.js').length, 0);
    assert.equal(findCopyIssues('const line = `Step ${index - 1} of the audit`;', '.js').length, 0);
    assert.equal(findCopyIssues('const shader = `return 1.0 - exp(-x); abs(p.y - yL); float g = (tg - GATHER_START);`;', '.js').length, 0);
    assert.equal(findCopyIssues('const label = "Call us - today";', '.js').some((hit) => hit.rule === 'spaced hyphen'), true);
    assert.equal(findCopyIssues('const label = "See this \\u2014 now";', '.js').some((hit) => hit.rule === 'em dash'), true);
    assert.equal(findCopyIssues('const label = "Range \\u2013 3";', '.js').some((hit) => hit.rule === 'en dash'), true);
    assert.equal(findCopyIssues('<p>See this &mdash; now</p>', '.html').some((hit) => hit.rule === 'em dash'), true);
    assert.equal(findCopyIssues('<p>Range &ndash; end</p>', '.html').some((hit) => hit.rule === 'en dash'), true);
    assert.equal(findCopyIssues('const label = "$5,000 - $10,000";', '.js').some((hit) => hit.rule === 'spaced hyphen'), true);
    assert.equal(findCopyIssues("export default () => <p>Spec{' '}Reviewer</p>;", '.jsx').some((hit) => hit.rule === 'Spec Reviewer'), true);
    assert.equal(findCopyIssues('<img alt="Spec Reviewer card" />', '.html').some((hit) => hit.rule === 'Spec Reviewer'), true);
});

test('flags Spec Reviewer inside site copy', () => {
    const hits = findCopyIssues('export const name = "Spec Reviewer";', '.js');
    assert.equal(hits.some((hit) => hit.rule === 'Spec Reviewer'), true);
});

test('site copy has no forbidden dashes and no Spec Reviewer', () => {
    const issues = scanSiteCopy();
    assert.deepEqual(issues, []);
});

test('homepage sells the paid audit on the existing booking link', () => {
    assert.equal(CTA_LABEL, 'Book a 20 minute scope call');
    assert.equal(CAL_URL, 'https://cal.com/corefix.ai/30min');
    assert.match(ROUTES['/'].description, /\$5,000 to \$10,000/);
    assert.match(ROUTES['/'].h1, /Find the leaks/);
    const home = ROUTES['/'];
    const shell = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
    assert.equal(shell.includes(`<title>${home.title}</title>`), true);
    assert.equal(shell.includes(`content="${home.description}"`), true);
    assert.equal(/spec reviewer/i.test(shell), false);
    const blob = JSON.stringify(jsonLdForPath('/'));
    assert.match(blob, /\$5,000 to \$10,000/);
    assert.match(blob, /AI Consulting Audit/);
    assert.equal(/spec reviewer/i.test(blob), false);
    const sitemap = JSON.stringify(ROUTES);
    assert.equal(/spec reviewer/i.test(sitemap), false);
    assert.equal(personJsonLd().jobTitle, 'AI consultant, YouTube educator, speaker');
    const servicesFaq = JSON.stringify(jsonLdForPath('/services'));
    assert.equal(/Twenty minutes/.test(servicesFaq), false);
    assert.match(servicesFaq, /20 minute scope call/);
    const article = applyOgType('<meta property="og:type" content="website" />', 'article');
    assert.match(article, /property="og:type" content="article"/);
    const png = readFileSync(new URL('../../public/og-image.png', import.meta.url));
    assert.deepEqual(pngSize(png), { width: 1200, height: 630 });
});
