/**
 * Cloudflare Pages advanced-mode request handler.
 * Order matches live Vercel: trailing-slash 308, then vercel.json redirects,
 * then /api adapters, then static assets / custom 404.
 */
import {
    apiRouteName,
    applyHeaders,
    assetCandidates,
    findRedirect,
    isApiPath,
    loadHeaderRules,
    loadRedirectRules,
    normalizePathname,
    stripTrailingSlash,
    trailingSlashEnabled,
} from './routing.js';
import { runVercelHandler, safeApiError } from './vercel-adapter.js';

import aiReadySubmit from '../api/ai-ready-submit.js';
import vapiTools from '../api/vapi-tools.js';
import aiOpsSlots from '../api/ai-ops-slots.js';
import createCheckout from '../api/create-checkout.js';

const API_HANDLERS = {
    'ai-ready-submit': aiReadySubmit,
    'vapi-tools': vapiTools,
    'ai-ops-slots': aiOpsSlots,
    'create-checkout': createCheckout,
};

export function createPagesHandler(vercelConfig, apiHandlers = API_HANDLERS) {
    const redirectRules = loadRedirectRules(vercelConfig);
    const headerRules = loadHeaderRules(vercelConfig);
    const trailingSlash = trailingSlashEnabled(vercelConfig);

    return {
        redirectRules,
        headerRules,
        async fetch(request, env = {}) {
            return handleRequest(request, env, {
                redirectRules,
                headerRules,
                trailingSlash,
                apiHandlers,
            });
        },
    };
}

export async function handleRequest(request, env, ctx) {
    const url = new URL(request.url);
    const pathname = normalizePathname(url.pathname);
    if (pathname !== url.pathname) {
        return redirectResponse(308, `${pathname}${url.search}`);
    }

    const stripped = stripTrailingSlash(pathname, ctx.trailingSlash);
    if (stripped) {
        const location = `${stripped}${url.search}`;
        return redirectResponse(308, location);
    }

    const matched = findRedirect(ctx.redirectRules, request);
    if (matched) return redirectResponse(matched.status, matched.location);

    if (isApiPath(pathname)) {
        return handleApi(request, env, pathname, ctx.apiHandlers);
    }

    if (pathname === '/404.html' || pathname === '/404') {
        return notFoundResponse(request, env, ctx.headerRules, '/404.html');
    }

    if (isReservedPagesPath(pathname)) {
        return notFoundResponse(request, env, ctx.headerRules, pathname);
    }

    const asset = await fetchAsset(request, env, pathname);
    if (asset) {
        if (asset.status === 404) {
            return notFoundResponse(request, env, ctx.headerRules, pathname);
        }
        return applyHeaders(asset, ctx.headerRules, pathname);
    }

    return notFoundResponse(request, env, ctx.headerRules, pathname);
}

async function handleApi(request, env, pathname, apiHandlers) {
    const name = apiRouteName(pathname);
    const handler = name ? apiHandlers[name] : null;
    if (!handler) {
        return new Response('Not Found', {
            status: 404,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
    }

    try {
        return await runVercelHandler(handler, request, env);
    } catch (err) {
        console.error('api handler failed', name);
        return safeApiError();
    }
}

async function fetchAsset(request, env, pathname) {
    if (!env?.ASSETS || typeof env.ASSETS.fetch !== 'function') return null;

    for (const candidate of assetCandidates(pathname)) {
        const assetUrl = new URL(candidate, request.url);
        const assetRequest = new Request(assetUrl, request);
        let response;
        try {
            response = await env.ASSETS.fetch(assetRequest);
        } catch {
            continue;
        }

        // Pages pretty-URL handling may 308 /services → /services/. Follow internally
        // so the browser URL stays slash-free, matching Vercel trailingSlash: false.
        if (isRedirect(response.status)) {
            const location = response.headers.get('Location');
            if (location) {
                const next = new URL(location, request.url);
                if (next.origin === new URL(request.url).origin) {
                    try {
                        response = await env.ASSETS.fetch(new Request(next, request));
                    } catch {
                        continue;
                    }
                }
            }
        }

        if (response.status !== 404) {
            if (candidate !== pathname && response.ok) {
                return new Response(request.method === 'HEAD' ? null : response.body, {
                    status: 200,
                    headers: response.headers,
                });
            }
            return response;
        }
    }
    return null;
}

function isReservedPagesPath(pathname) {
    return pathname === '/_worker.js'
        || pathname === '/_redirects'
        || pathname === '/_headers'
        || pathname === '/_routes.json';
}

function isRedirect(status) {
    return status === 301 || status === 302 || status === 307 || status === 308;
}

async function notFoundResponse(request, env, headerRules, pathname) {
    let body = '';
    if (env?.ASSETS && typeof env.ASSETS.fetch === 'function') {
        const page = await env.ASSETS.fetch(new Request(new URL('/404.html', request.url)));
        if (page.ok || page.status === 404) body = await page.text();
    }
    if (!body) {
        body = '<!doctype html><html lang="en"><head><meta charset="UTF-8" /><meta name="robots" content="noindex, nofollow" /><title>Page not found | CoreFix</title></head><body><h1>Page not found</h1></body></html>';
    }

    const headers = new Headers({
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=0, must-revalidate',
        'X-Robots-Tag': 'noindex, nofollow',
    });
    const response = new Response(request.method === 'HEAD' ? null : body, {
        status: 404,
        headers,
    });
    return applyHeaders(response, headerRules, pathname === '/404' ? '/404.html' : pathname);
}

function redirectResponse(status, location) {
    return new Response(null, {
        status,
        headers: { Location: location },
    });
}
