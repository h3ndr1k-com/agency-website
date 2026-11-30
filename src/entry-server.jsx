/**
 * SSR entry for build-time prerender. Same AppShell the client hydrates.
 * AppShell eagerly resolves the /ai-ready page under import.meta.env.SSR.
 */
import { Suspense } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import AppShell from './AppShell.jsx'

export function render(path) {
    return renderToString(
        <StaticRouter location={path}>
            <Suspense fallback={null}>
                <AppShell />
            </Suspense>
        </StaticRouter>
    )
}
