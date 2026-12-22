/**
 * Bridge Cloudflare Request/env to the existing Vercel Node (req, res) handlers.
 * Handler modules stay unchanged; this file only translates the calling convention.
 */

const JSON_TYPE = /application\/json|\+json/i;

export function applyEnv(env) {
    if (!env || typeof process === 'undefined' || !process.env) return;
    for (const [key, value] of Object.entries(env)) {
        if (typeof value === 'string') process.env[key] = value;
    }
}

export async function runVercelHandler(handler, request, env) {
    applyEnv(env);
    const req = await toNodeRequest(request);
    const res = createNodeResponse();
    await handler(req, res);
    return res.toResponse(request.method);
}

export async function toNodeRequest(request) {
    const url = new URL(request.url);
    const headers = {};
    request.headers.forEach((value, key) => {
        headers[key.toLowerCase()] = value;
    });
    if (!headers.host) headers.host = url.host;

    const raw = request.method === 'GET' || request.method === 'HEAD'
        ? ''
        : await request.text();

    const req = {
        method: request.method,
        url: `${url.pathname}${url.search}`,
        headers,
        body: undefined,
        async *[Symbol.asyncIterator]() {
            if (raw) yield new TextEncoder().encode(raw);
        },
    };

    if (raw) {
        const contentType = headers['content-type'] || '';
        if (JSON_TYPE.test(contentType) || looksLikeJson(raw)) {
            try {
                req.body = JSON.parse(raw);
            } catch {
                req.body = raw;
            }
        } else {
            req.body = raw;
        }
    }

    return req;
}

function looksLikeJson(raw) {
    const trimmed = raw.trim();
    return trimmed.startsWith('{') || trimmed.startsWith('[');
}

export function createNodeResponse() {
    const headers = new Headers();
    let statusCode = 200;
    let body = null;
    let ended = false;

    const res = {
        get statusCode() {
            return statusCode;
        },
        set statusCode(value) {
            statusCode = Number(value) || 200;
        },
        setHeader(name, value) {
            headers.set(name, Array.isArray(value) ? value.join(', ') : String(value));
        },
        getHeader(name) {
            return headers.get(name);
        },
        status(code) {
            statusCode = Number(code) || 200;
            return res;
        },
        json(payload) {
            if (!headers.has('Content-Type')) {
                headers.set('Content-Type', 'application/json; charset=utf-8');
            }
            body = JSON.stringify(payload);
            ended = true;
            return res;
        },
        end(chunk) {
            if (chunk != null && body == null) body = chunk;
            ended = true;
            return res;
        },
        toResponse(method) {
            if (!ended && body == null) body = '';
            const init = { status: statusCode, headers };
            if (method === 'HEAD') return new Response(null, init);
            return new Response(body, init);
        },
    };

    return res;
}

export function safeApiError() {
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
        status: 500,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
        },
    });
}
