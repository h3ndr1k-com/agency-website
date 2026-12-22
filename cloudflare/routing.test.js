import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import {
    findRedirect,
    headersForPath,
    loadHeaderRules,
    loadRedirectRules,
    matchPath,
    normalizePathname,
    stripTrailingSlash,
} from './routing.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const vercelConfig = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'));
const redirectRules = loadRedirectRules(vercelConfig);
const headerRules = loadHeaderRules(vercelConfig);

function req(path, host = 'www.corefix.app') {
    return new Request(`https://${host}${path}`, { headers: { host } });
}

test('derives every vercel.json redirect without dropping rules', () => {
    assert.equal(vercelConfig.redirects.length, 40);
    assert.equal(redirectRules.length, 40);
    assert.deepEqual(
        redirectRules.map((rule) => rule.source),
        vercelConfig.redirects.map((rule) => rule.source),
    );
});

test('host redirect sends apex paths to www and keeps the query string', () => {
    const match = findRedirect(redirectRules, req('/services?x=1', 'corefix.app'));
    assert.ok(match);
    assert.equal(match.status, 308);
    assert.equal(match.location, 'https://www.corefix.app/services?x=1');
});

test('host redirect does not fire on www', () => {
    const match = findRedirect(redirectRules, req('/services', 'www.corefix.app'));
    assert.equal(match, null);
});

test('legacy service paths redirect, including nested and trailing-slash sources', () => {
    const cases = [
        ['/services/voice-agent', '/services'],
        ['/services/voice-agent/', '/services'],
        ['/services/voice-agent/foo', '/services'],
        ['/pricing', '/services'],
        ['/book?x=1', '/?x=1'],
        ['/spec-studio/anything', '/'],
        ['/insights/chatgpt-for-coaches', '/insights'],
    ];
    for (const [from, to] of cases) {
        const match = findRedirect(redirectRules, req(from));
        assert.ok(match, from);
        assert.equal(match.status, 301, from);
        assert.equal(match.location, to, from);
    }
});

test('trailing-slash sources in vercel.json still compile and match', () => {
    for (const source of ['/privacy/', '/terms/', '/services/', '/book/']) {
        const rule = redirectRules.find((entry) => entry.source === source);
        assert.ok(rule, source);
        assert.ok(matchPath(rule.matcher, source), source);
    }
    const catchAll = redirectRules.find((entry) => entry.source === '/:path+/');
    assert.ok(catchAll);
    assert.deepEqual(matchPath(catchAll.matcher, '/about/'), { path: 'about' });
    assert.equal(matchPath(catchAll.matcher, '/'), null);
});

test('normalizePathname collapses duplicate slashes and backslashes', () => {
    assert.equal(normalizePathname('//evil.com/'), '/evil.com/');
    assert.equal(normalizePathname('/\\evil.com/'), '/evil.com/');
    assert.equal(normalizePathname('/services'), '/services');
});

test('trailingSlash false strips a final slash and keeps the query string', () => {
    assert.equal(vercelConfig.trailingSlash, false);
    assert.equal(stripTrailingSlash('/services/', false), '/services');
    assert.equal(stripTrailingSlash('/about/', false), '/about');
    assert.equal(stripTrailingSlash('/', false), null);
    assert.equal(stripTrailingSlash('/services', false), null);
});

test('header rules from vercel.json cover 404.html and brand assets', () => {
    assert.equal(headerRules.length, 3);
    const notFound = headersForPath(headerRules, '/404.html');
    assert.equal(notFound.some((h) => h.key === 'X-Robots-Tag' && h.value === 'noindex, nofollow'), true);
    const brandKit = headersForPath(headerRules, '/brand/brand-kit.html');
    assert.equal(brandKit.some((h) => h.key === 'X-Robots-Tag' && h.value === 'noindex, nofollow'), true);
    const brandIcon = headersForPath(headerRules, '/brand/icon.svg');
    assert.equal(brandIcon.some((h) => h.key === 'X-Robots-Tag' && h.value === 'noindex, nofollow'), true);
    assert.equal(headersForPath(headerRules, '/services').length, 0);
});
