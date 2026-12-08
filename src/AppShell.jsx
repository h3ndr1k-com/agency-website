import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import App from './App.jsx'
import ServicesPage from './Services.jsx'
import AboutPage from './About.jsx'
import {
    InsightsIndex,
    InsightPrivacy,
    InsightCost,
} from './Insights.jsx'
import { Privacy, Terms, NotFound } from './Legal.jsx'
import { ResourcesIndex, ResourceAiRules } from './Resources.jsx'
import { loadAiReady } from './loadAiReady.js'

// Vite drops the unused branch: client keeps React.lazy; SSR eagerly resolves the page.
const AiReadyPage = import.meta.env.SSR
    ? (await loadAiReady()).default
    : lazy(loadAiReady)

function ScrollToHash() {
    const { pathname, hash } = useLocation()
    useEffect(() => {
        if (hash) {
            const t = setTimeout(() => {
                document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
            }, 150)
            return () => clearTimeout(t)
        }
        if (typeof window !== 'undefined') window.scrollTo(0, 0)
    }, [pathname, hash])
    return null
}

/** Shared route tree for SSR prerender and client hydrate (must match 1:1). */
export default function AppShell() {
    return (
        <>
            <ScrollToHash />
            <Suspense fallback={null}>
                <Routes>
                    <Route path="/" element={<App />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/ai-ready" element={<AiReadyPage />} />
                    <Route path="/insights" element={<InsightsIndex />} />
                    <Route path="/insights/ai-privacy-and-your-data" element={<InsightPrivacy />} />
                    <Route path="/insights/ai-consultant-cost" element={<InsightCost />} />
                    <Route path="/resources" element={<ResourcesIndex />} />
                    <Route path="/resources/ai-rules" element={<ResourceAiRules />} />
                    <Route path="/privacy" element={<Privacy />} />
                    <Route path="/terms" element={<Terms />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Suspense>
        </>
    )
}
