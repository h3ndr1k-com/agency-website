import { Link } from 'react-router-dom';
import SeoHead from './SeoHead.jsx';
import { SiteNavbar, Footer, GridOverlay, SectionLabel, BookingCta } from './shared.jsx';
import { ROUTES } from './seo.js';

/**
 * Interior page chrome matching the live dark / grid / amber system.
 * Keeps type, color, and layout language; copy comes from each page.
 * Hero size/padding matches the homepage Hero (full viewport, bottom-aligned).
 */
const PAGE_HERO_IMAGES = {
    '/services': '/img/mountain-path-1920.jpg',
    '/about': '/img/hero-about-forest-1920.jpg',
    '/ai-ready': '/img/hero-ai-ready-signal-1920.jpg',
    '/insights': '/img/hero-insights-coast-1920.jpg',
    '/insights/ai-privacy-and-your-data': '/img/hero-privacy-lake-1920.jpg',
    '/insights/ai-consultant-cost': '/img/hero-cost-fog-1920.jpg',
};

const DEFAULT_HERO_IMAGE = '/img/mountain-path-1920.jpg';

export default function PageShell({
    path,
    label,
    children,
    showCta = true,
    narrow = false,
    heroImage,
    subtitle,
}) {
    const meta = ROUTES[path] || ROUTES['/'];
    const backgroundSrc = heroImage || PAGE_HERO_IMAGES[path] || DEFAULT_HERO_IMAGE;

    return (
        <div className="w-full min-h-screen font-sans bg-[#0A0A0A] text-white selection:bg-amber-500 selection:text-black relative">
            <SeoHead path={path} />
            <SiteNavbar />
            <main>
                <section className="relative min-h-[100svh] flex flex-col justify-end pb-12 md:pb-20 overflow-hidden pt-28 md:pt-32">
                    <div className="absolute inset-0 z-0" aria-hidden>
                        <img
                            src={backgroundSrc}
                            alt=""
                            className="absolute inset-0 h-full w-full object-cover object-center grayscale contrast-[1.12] brightness-90"
                            loading="eager"
                            decoding="async"
                        />
                        <div className="absolute inset-0 bg-[#0A0A0A]/40" />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0A0A]/30 to-[#0A0A0A]" />
                    </div>
                    <GridOverlay />
                    <div className={`relative z-40 mx-auto px-6 w-full ${narrow ? 'max-w-3xl' : 'max-w-[1400px]'}`}>
                        {label && (
                            <div className="mb-8">
                                <SectionLabel>{label}</SectionLabel>
                            </div>
                        )}
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-[-0.02em] leading-[1.05] max-w-4xl">
                            {meta.h1}
                        </h1>
                        {subtitle ? (
                            <p className="mt-5 text-zinc-200 text-base md:text-lg max-w-3xl">{subtitle}</p>
                        ) : null}
                    </div>
                </section>
                <div
                    className={`mx-auto px-6 pt-20 md:pt-28 pb-24 md:pb-32 ${narrow ? 'max-w-3xl' : 'max-w-[1400px]'}`}
                >
                    {children}
                    {showCta && (
                        <div className="mt-16 p-8 md:p-12 bg-[#111] border border-white/50 flex flex-col md:flex-row justify-between gap-6 items-start md:items-center">
                            <p className="text-zinc-200 text-base md:text-lg max-w-2xl">
                                Book a 20 minute scope call. The audit stands on its own.
                            </p>
                            <BookingCta className="whitespace-normal text-center max-w-xs" />
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}

export function Prose({ children }) {
    return <div className="space-y-6 text-zinc-300 text-sm md:text-base leading-relaxed max-w-3xl">{children}</div>;
}

export function PageH2({ children }) {
    return <h2 className="text-2xl md:text-3xl font-bold text-white tracking-[-0.02em] mt-14 mb-5">{children}</h2>;
}

export function AuthorByline({ reviewed = '29 Nov 2026' }) {
    return (
        <p className="text-zinc-400 text-sm mb-10">
            By{' '}
            <Link to="/about" className="text-amber-500 hover:text-white transition-colors">
                Hendrik Kaiser
            </Link>
            {' · '}
            Last reviewed {reviewed}
        </p>
    );
}

export function FaqList({ faqs }) {
    return (
        <div className="mt-10 space-y-0 border-t border-white/20 max-w-3xl">
            {faqs.map((faq) => (
                <details key={faq.q} className="border-b border-white/20 py-5 group">
                    <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-white text-[11px] md:text-xs font-ui font-semibold uppercase tracking-[0.12em]">
                        {faq.q}
                        <span className="text-zinc-400 text-lg group-open:text-amber-500 group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <p className="text-zinc-300 text-sm leading-relaxed mt-4 pr-8">{faq.a}</p>
                </details>
            ))}
        </div>
    );
}
