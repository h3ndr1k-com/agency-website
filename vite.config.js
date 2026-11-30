import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const rootDir = fileURLToPath(new URL('.', import.meta.url))

/** Local preview mirrors vercel.json 301s and forces /404.html + unknown paths to HTTP 404. */
const PREVIEW_REDIRECTS = [
    ['/services/voice-agent', '/services'],
    ['/services/ai-strategy', '/services'],
    ['/services/custom-agents', '/services'],
    ['/ai-ops-setup', '/services'],
    ['/spec-studio', '/'],
    ['/book', '/'],
    ['/pricing', '/services'],
    ['/coaches', '/services'],
    ['/small-business', '/services'],
    ['/insights/ai-for-life-coaches', '/insights'],
    ['/insights/ai-for-executive-coaches', '/insights'],
    ['/insights/chatgpt-for-coaches', '/insights'],
    ['/insights/ai-coach-vs-consultant', '/insights'],
]

/**
 * MPA clean URLs for preview: /services -> /services/index.html when that file exists.
 * Unknown paths and /404.html return 404 with the prerendered 404 body (no SPA fallback).
 */
function prerenderCleanUrlsPlugin() {
    return {
        name: 'corefix-prerender-clean-urls',
        configurePreviewServer(server) {
            server.middlewares.use((req, res, next) => {
                if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) return next()
                const [pathname, qs] = req.url.split('?')
                const clean = pathname.replace(/\/$/, '') || '/'
                const q = qs ? `?${qs}` : ''

                for (const [from, to] of PREVIEW_REDIRECTS) {
                    if (clean === from || pathname === `${from}/` || clean.startsWith(`${from}/`)) {
                        res.statusCode = 301
                        res.setHeader('Location', to)
                        res.end()
                        return
                    }
                }

                if (clean === '/404' || pathname === '/404.html') {
                    const body = readFileSync(join(server.config.root, 'dist', '404.html'))
                    res.statusCode = 404
                    res.setHeader('Content-Type', 'text/html; charset=utf-8')
                    res.end(body)
                    return
                }

                if (rawIsFile(pathname)) return next()

                if (clean !== '/') {
                    const indexRel = join(clean.slice(1), 'index.html')
                    const indexAbs = join(server.config.root, 'dist', indexRel)
                    if (existsSync(indexAbs)) {
                        req.url = `/${indexRel.replace(/\\/g, '/')}${q}`
                        return next()
                    }
                    const body = readFileSync(join(server.config.root, 'dist', '404.html'))
                    res.statusCode = 404
                    res.setHeader('Content-Type', 'text/html; charset=utf-8')
                    res.end(body)
                    return
                }
                next()
            })
        },
    }
}

function rawIsFile(pathname) {
    return pathname.includes('.') && !pathname.endsWith('.html')
}

// Vite does not serve the Vercel functions in /api. This mounts them in `npm run dev` only.
function apiDevPlugin() {
    return {
        name: 'corefix-api-dev',
        configureServer(server) {
            server.middlewares.use(async (req, res, next) => {
                const url = req.url || ''
                const route = url.startsWith('/api/ai-ops-slots')
                    ? 'ai-ops-slots.js'
                    : url.startsWith('/api/create-checkout')
                        ? 'create-checkout.js'
                        : null
                if (!route) return next()

                if (typeof res.status !== 'function') {
                    res.status = (code) => {
                        res.statusCode = code
                        return {
                            json(body) {
                                if (!res.headersSent) res.setHeader('Content-Type', 'application/json; charset=utf-8')
                                res.end(JSON.stringify(body))
                            },
                        }
                    }
                }

                try {
                    const href = pathToFileURL(join(server.config.root, 'api', route)).href
                    const mod = await import(href)
                    await mod.default(req, res)
                } catch (err) {
                    console.error(err)
                    if (!res.headersSent) {
                        res.statusCode = 500
                        res.setHeader('Content-Type', 'application/json; charset=utf-8')
                        res.end(JSON.stringify({ error: 'API failed' }))
                    }
                }
            })
        },
    }
}

// https://vitejs.dev/config/
// appType mpa: preview/serve must use per-route prerendered HTML (no SPA
// fallback to index.html). That keeps hydrateRoot matched to the right tree.
export default defineConfig({
    appType: 'mpa',
    plugins: [react(), apiDevPlugin(), prerenderCleanUrlsPlugin()],
    resolve: {
        alias: {
            '@': resolve(rootDir, 'src'),
        },
    },
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (!id.includes('node_modules')) return
                    if (id.includes('gsap')) return 'gsap'
                    if (id.includes('motion')) return 'motion'
                    if (id.includes('lucide-react')) return 'icons'
                    if (id.includes('react-dom') || id.includes('/react/') || id.includes('react-router')) return 'react-vendor'
                },
            },
        },
    },
})
