/**
 * Derive Cloudflare Pages routing from vercel.json so the two hosts cannot drift.
 * Pure functions: no I/O, safe to unit test and to bundle into dist/_worker.js.
 */

const PARAM = /:([A-Za-z_][A-Za-z0-9_]*)([*+])?/g;

export function loadRedirectRules(vercelConfig) {
    const redirects = Array.isArray(vercelConfig?.redirects) ? vercelConfig.redirects : [];
    return redirects.map((rule, index) => compileRedirect(rule, index));
}

export function loadHeaderRules(vercelConfig) {
    const headers = Array.isArray(vercelConfig?.headers) ? vercelConfig.headers : [];
    return headers.map((rule, index) => ({
        index,
        source: rule.source,
        matcher: compilePath(rule.source),
        headers: Array.isArray(rule.headers) ? rule.headers : [],
    }));
}

export function trailingSlashEnabled(vercelConfig) {
    return vercelConfig?.trailingSlash === true;
}

function compileRedirect(rule, index) {
    return {
        index,
        source: rule.source,
        destination: rule.destination,
        status: redirectStatus(rule),
        matcher: compilePath(rule.source),
        destParams: destinationParams(rule.destination),
        host: hostCondition(rule),
    };
}

function redirectStatus(rule) {
    if (Number.isInteger(rule.statusCode)) return rule.statusCode;
    // Current Vercel permanent redirects are 308; live apex currently answers 307
    // via the project domain setting. Follow vercel.json: permanent true → 308.
    if (rule.permanent === true) return 308;
    if (rule.permanent === false) return 307;
    return 308;
}

function hostCondition(rule) {
    const has = Array.isArray(rule.has) ? rule.has : [];
    const host = has.find((entry) => entry && entry.type === 'host' && entry.value);
    return host ? String(host.value).toLowerCase() : null;
}

function destinationParams(destination) {
    const names = [];
    String(destination).replace(PARAM, (_, name) => {
        names.push(name);
        return _;
    });
    return names;
}

export function compilePath(source) {
    const keys = [];
    let pattern = '^';
    let last = 0;
    const re = new RegExp(PARAM.source, 'g');
    let match;
    while ((match = re.exec(source))) {
        pattern += escapeRegex(source.slice(last, match.index));
        const [, name, modifier] = match;
        keys.push(name);
        if (modifier === '*') pattern += '(.*)';
        else if (modifier === '+') pattern += '(.+)';
        else pattern += '([^/]+)';
        last = match.index + match[0].length;
    }
    pattern += escapeRegex(source.slice(last));
    pattern += '$';
    return { keys, regex: new RegExp(pattern) };
}

function escapeRegex(value) {
    return value.replace(/[|\\{}()[\]^$+*?.]/g, '\\$&');
}

export function matchPath(matcher, pathname) {
    const result = matcher.regex.exec(pathname);
    if (!result) return null;
    const params = {};
    matcher.keys.forEach((key, i) => {
        const value = result[i + 1];
        params[key] = value == null ? '' : value;
    });
    return params;
}

export function hostnameOf(request) {
    const url = new URL(request.url);
    const host = (url.hostname || request.headers.get('host') || '')
        .split(',')[0]
        .trim()
        .toLowerCase();
    return host.replace(/:\d+$/, '');
}

export function normalizePathname(pathname) {
    let path = String(pathname || '/').replace(/\\/g, '/');
    if (!path.startsWith('/')) path = `/${path}`;
    path = path.replace(/\/{2,}/g, '/');
    return path || '/';
}

export function findRedirect(rules, request) {
    const url = new URL(request.url);
    const pathname = url.pathname;
    const hostname = hostnameOf(request);

    for (const rule of rules) {
        if (rule.host && rule.host !== hostname) continue;
        const params = matchPath(rule.matcher, pathname);
        if (!params) continue;
        const location = buildLocation(rule, params, url);
        return { status: rule.status, location, rule };
    }
    return null;
}

function buildLocation(rule, params, url) {
    let destination = rule.destination;
    for (const name of rule.destParams) {
        const value = params[name] ?? '';
        destination = destination.replace(new RegExp(`:${name}[*+]?`, 'g'), value);
    }

    const absolute = destination.startsWith('http://') || destination.startsWith('https://');
    const destUrl = absolute ? new URL(destination) : new URL(destination, url.origin);

    if (!destUrl.search && url.search) destUrl.search = url.search;
    if (absolute) return destUrl.toString();
    return `${destUrl.pathname}${destUrl.search}${destUrl.hash}`;
}

export function stripTrailingSlash(pathname, trailingSlash) {
    if (trailingSlash) return null;
    if (!pathname || pathname === '/') return null;
    if (!pathname.endsWith('/')) return null;
    return pathname.replace(/\/+$/, '') || '/';
}

export function headersForPath(headerRules, pathname) {
    const out = [];
    for (const rule of headerRules) {
        if (matchPath(rule.matcher, pathname)) out.push(...rule.headers);
    }
    return out;
}

export function applyHeaders(response, headerRules, pathname) {
    const extras = headersForPath(headerRules, pathname);
    if (!extras.length) return response;
    const headers = new Headers(response.headers);
    for (const header of extras) {
        if (header?.key) headers.set(header.key, header.value ?? '');
    }
    return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
    });
}

export function isApiPath(pathname) {
    return pathname === '/api' || pathname.startsWith('/api/');
}

export function apiRouteName(pathname) {
    const clean = pathname.replace(/\/+$/, '') || '/';
    const match = /^\/api\/([A-Za-z0-9_-]+)$/.exec(clean);
    return match ? match[1] : null;
}

export function assetCandidates(pathname) {
    if (!pathname || pathname === '/') return ['/index.html'];
    const last = pathname.split('/').pop() || '';
    // Match Vercel without cleanUrls: /services -> services/index.html, but /index
    // and /brand/brand-kit do not silently resolve to .html files.
    if (!last.includes('.')) return [`${pathname}/index.html`];
    return [pathname];
}
