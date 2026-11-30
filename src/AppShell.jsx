import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import App from './App.jsx'
import ServicesPage from './Services.jsx'
import AboutPage from './About.jsx'
import CoachesPage from './Coaches.jsx'
import SmallBusinessPage from './SmallBusiness.jsx'
import PricingPage from './Pricing.jsx'
import {
    InsightsIndex,
    InsightPrivacy,
    InsightCost,
    InsightLifeCoaches,
    InsightExecutiveCoaches,
    InsightChatgpt,
    InsightCoachVsConsultant,
} from './Insights.jsx'
import { Privacy, Terms, NotFound } from './Legal.jsx'
import AiReadyPage from './AiReady.jsx'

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
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/coaches" element={<CoachesPage />} />
                <Route path="/small-business" element={<SmallBusinessPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/ai-ready" element={<AiReadyPage />} />
                <Route path="/insights" element={<InsightsIndex />} />
                <Route path="/insights/ai-privacy-and-your-data" element={<InsightPrivacy />} />
                <Route path="/insights/ai-consultant-cost" element={<InsightCost />} />
                <Route path="/insights/ai-for-life-coaches" element={<InsightLifeCoaches />} />
                <Route path="/insights/ai-for-executive-coaches" element={<InsightExecutiveCoaches />} />
                <Route path="/insights/chatgpt-for-coaches" element={<InsightChatgpt />} />
                <Route path="/insights/ai-coach-vs-consultant" element={<InsightCoachVsConsultant />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    )
}
