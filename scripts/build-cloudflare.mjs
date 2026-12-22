#!/usr/bin/env node
/**
 * Bundle the Pages advanced-mode worker into dist/_worker.js.
 * Redirects and headers are compiled from vercel.json at bundle time.
 * Vercel ignores this file; Cloudflare Pages Git builds pick it up from dist.
 */
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const outfile = join(dist, '_worker.js');

if (!existsSync(dist)) {
    console.error('dist/ is missing. Run vite build && prerender first.');
    process.exit(1);
}

const NODE_BUILTINS = [
    'assert', 'async_hooks', 'buffer', 'child_process', 'cluster', 'console', 'constants',
    'crypto', 'dgram', 'diagnostics_channel', 'dns', 'domain', 'events', 'fs', 'http',
    'http2', 'https', 'inspector', 'module', 'net', 'os', 'path', 'perf_hooks', 'process',
    'punycode', 'querystring', 'readline', 'repl', 'stream', 'string_decoder', 'sys',
    'timers', 'tls', 'trace_events', 'tty', 'url', 'util', 'v8', 'vm', 'wasi',
    'worker_threads', 'zlib',
];

await esbuild.build({
    entryPoints: [join(root, 'cloudflare/worker.js')],
    outfile,
    bundle: true,
    format: 'esm',
    platform: 'neutral',
    target: 'es2022',
    conditions: ['workerd', 'worker', 'import', 'module', 'browser', 'default'],
    mainFields: ['browser', 'module', 'main'],
    alias: {
        undici: join(root, 'node_modules/@vercel/blob/dist/undici-browser.js'),
    },
    external: [
        'node:*',
        ...NODE_BUILTINS,
        ...NODE_BUILTINS.map((name) => `node:${name}`),
        ...NODE_BUILTINS.map((name) => `node:${name}/*`),
        'cloudflare:*',
    ],
    logLevel: 'info',
    legalComments: 'none',
});

console.log('cloudflare pages worker → dist/_worker.js');
