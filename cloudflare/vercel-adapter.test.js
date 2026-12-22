import assert from 'node:assert/strict';
import test from 'node:test';
import { applyEnv, runVercelHandler, toNodeRequest } from './vercel-adapter.js';

function jsonHandler(req, res) {
    if (req.method === 'GET') {
        return res.status(200).json({ ok: true, method: 'GET', query: req.url, env: process.env.ADAPTER_TEST_VALUE || null });
    }
    if (req.method !== 'POST') {
        return res.status(405).json({ ok: false, error: 'Method not allowed' });
    }
    return res.status(201).json({ ok: true, body: req.body, secretSeen: Boolean(process.env.ADAPTER_TEST_SECRET) });
}

test('GET adapter forwards query strings and status codes', async () => {
    const response = await runVercelHandler(
        jsonHandler,
        new Request('https://www.corefix.app/api/example?claimId=abc'),
        {},
    );
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('content-type'), 'application/json; charset=utf-8');
    const body = await response.json();
    assert.equal(body.method, 'GET');
    assert.equal(body.query, '/api/example?claimId=abc');
});

test('POST adapter parses JSON bodies', async () => {
    const response = await runVercelHandler(
        jsonHandler,
        new Request('https://www.corefix.app/api/example', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ hello: 'world' }),
        }),
        {},
    );
    assert.equal(response.status, 201);
    const body = await response.json();
    assert.deepEqual(body.body, { hello: 'world' });
});

test('adapter copies string env bindings onto process.env', async () => {
    const previous = process.env.ADAPTER_TEST_VALUE;
    try {
        const response = await runVercelHandler(
            jsonHandler,
            new Request('https://www.corefix.app/api/example'),
            { ADAPTER_TEST_VALUE: 'from-cloudflare', ASSETS: { fetch() {} } },
        );
        const body = await response.json();
        assert.equal(body.env, 'from-cloudflare');
        assert.equal(process.env.ADAPTER_TEST_VALUE, 'from-cloudflare');
    } finally {
        if (previous === undefined) delete process.env.ADAPTER_TEST_VALUE;
        else process.env.ADAPTER_TEST_VALUE = previous;
    }
});

test('applyEnv ignores non-string bindings such as ASSETS', () => {
    applyEnv({ ASSETS: { fetch() {} }, ONLY_STRING: 'yes' });
    assert.equal(process.env.ONLY_STRING, 'yes');
    delete process.env.ONLY_STRING;
});

test('invalid JSON stays a string so handlers can reject it', async () => {
    const req = await toNodeRequest(new Request('https://www.corefix.app/api/example', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: '{nope',
    }));
    assert.equal(req.body, '{nope');
});

test('handler exceptions become a generic 500 without leaking secrets', async () => {
    const { createPagesHandler } = await import('./pages-handler.js');
    const handler = createPagesHandler({ trailingSlash: false, redirects: [], headers: [] }, {
        boom: async () => {
            throw new Error('STRIPE_SECRET_KEY=sk_live_do_not_leak');
        },
    });
    const response = await handler.fetch(new Request('https://www.corefix.app/api/boom', { method: 'POST' }), {});
    assert.equal(response.status, 500);
    const text = await response.text();
    assert.equal(text.includes('sk_live_do_not_leak'), false);
    assert.equal(text.includes('STRIPE_SECRET_KEY'), false);
    assert.match(text, /Internal Server Error/);
});

test('real ai-ready-submit handler keeps Vercel GET/POST semantics', async () => {
    const { default: aiReady } = await import('../api/ai-ready-submit.js');
    const get = await runVercelHandler(aiReady, new Request('https://www.corefix.app/api/ai-ready-submit'), {});
    assert.equal(get.status, 405);

    const post = await runVercelHandler(
        aiReady,
        new Request('https://www.corefix.app/api/ai-ready-submit', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ ping: true }),
        }),
        {},
    );
    assert.equal(post.status, 200);
    const body = await post.json();
    assert.equal(body.ok, true);
    assert.equal(typeof body.forwarded, 'boolean');
});
