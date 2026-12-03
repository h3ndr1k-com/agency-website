import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
    CAL_URL,
    CTA_LABEL,
    QUIZ_CTA_LABEL,
    EMAIL,
    LINKEDIN_URL,
    PRIMARY_NAV,
    FOOTER_NAV,
    YOUTUBE_URL,
} from './seo.js';

// ── Grid config ──
export const gridLineColor = 'rgba(255,255,255,0.05)';
export const gridPlusStyle = {
    color: 'rgba(255,255,255,0.15)',
    fontSize: 14,
    fontFamily: 'Inter, sans-serif',
    fontWeight: 300,
    lineHeight: '0',
    userSelect: 'none',
    position: 'absolute',
    transform: 'translate(-50%, -50%)',
};
export const gridVPositions = ['left-6', 'left-1/3', 'left-2/3', 'right-6'];
export const gridHPositions = ['25%', '50%', '75%'];

export const SectionGrid = () => (
    <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        {gridHPositions.map((top, i) => (
            <div key={`h-${i}`} className="absolute left-0 right-0 h-[1px]" style={{ background: gridLineColor, top }} />
        ))}
        <div className="max-w-[1400px] mx-auto h-full px-6 relative">
            {gridVPositions.map((pos, i) => (
                <div key={`v-${i}`} className={`absolute inset-y-0 ${pos} w-[1px]`} style={{ background: gridLineColor }}>
                    {gridHPositions.map((top) => (
                        <span key={top} style={{ ...gridPlusStyle, top }}>
                            +
                        </span>
                    ))}
                </div>
            ))}
        </div>
    </div>
);

const heroLineColor = 'rgba(255,255,255,0.14)';
const heroPlusStyle = { ...gridPlusStyle, color: 'rgba(255,255,255,0.30)' };

export const BrightGrid = ({ z = 'z-0' }) => (
    <div className={`absolute inset-0 ${z} pointer-events-none`} aria-hidden="true">
        {gridHPositions.map((top, i) => (
            <div key={`h-${i}`} className="absolute left-0 right-0 h-[1px]" style={{ background: heroLineColor, top }} />
        ))}
        <div className="max-w-[1400px] mx-auto h-full px-6 relative">
            {gridVPositions.map((pos, i) => (
                <div key={`v-${i}`} className={`absolute inset-y-0 ${pos} w-[1px]`} style={{ background: heroLineColor }}>
                    {gridHPositions.map((top) => (
                        <span key={top} style={{ ...heroPlusStyle, top }}>
                            +
                        </span>
                    ))}
                </div>
            ))}
        </div>
    </div>
);

export const GridOverlay = () => <BrightGrid z="z-20" />;

// ── Corner-accent button (supports both <a> and <Link>) ──
export const CornerButton = ({ href, to, children, filled, tone = 'amber', className = '', onClick, target, rel }) => {
    const filledTone = tone === 'grey' ? 'bg-zinc-300 text-black hover:bg-amber-500' : 'bg-amber-500 text-black hover:bg-zinc-300';
    const base = filled
        ? filledTone
        : 'bg-transparent text-white border border-white/70 hover:bg-white hover:text-black';
    const classes = `relative inline-flex items-center gap-3 px-7 py-4 font-bold text-[11px] font-ui uppercase tracking-[0.2em] transition-all duration-200 group ${base} ${className}`;
    const corners = (
        <>
            <span className="absolute -top-[3px] -left-[3px] w-3 h-3 border-t-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="absolute -bottom-[3px] -right-[3px] w-3 h-3 border-b-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-opacity" />
        </>
    );
    if (to) {
        return (
            <Link to={to} className={classes} onClick={onClick}>
                {corners}
                {children}
            </Link>
        );
    }
    const external = typeof href === 'string' && href.startsWith('http');
    const extProps = external
        ? { target: target || '_blank', rel: rel || 'noopener noreferrer' }
        : {};
    return (
        <a href={href} className={classes} onClick={onClick} {...extProps}>
            {corners}
            {children}
        </a>
    );
};

/** Primary booking CTA. Exact visible label and Cal.com href, sitewide. Optional label for page-specific CTAs. */
export const BookingCta = ({ filled = true, tone, className = '', label = CTA_LABEL }) => (
    <CornerButton href={CAL_URL} filled={filled} tone={tone} className={className}>
        {label} <ArrowUpRight size={14} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform shrink-0" />
    </CornerButton>
);

/** Quiz CTA. Same visual weight as BookingCta; routes to /ai-ready. */
export const QuizCta = ({ filled = true, tone, className = '' }) => (
    <CornerButton to="/ai-ready" filled={filled} tone={tone} className={className}>
        {QUIZ_CTA_LABEL}{' '}
        <ArrowUpRight size={14} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform shrink-0" />
    </CornerButton>
);

/**
 * Discovery call + AI readiness quiz as equal-weight buttons.
 * Side by side from sm up; stacked on mobile. Replaces the old "or take the quiz" text link.
 */
export const DualPrimaryCtas = ({ className = '', buttonClassName = '' }) => (
    <div
        className={`dual-primary-ctas flex flex-col sm:flex-row flex-wrap gap-3 items-stretch sm:items-center ${className}`}
    >
        <BookingCta className={buttonClassName} />
        <QuizCta className={buttonClassName} />
    </div>
);

// ── Section label pill ──
export const SectionLabel = ({ children }) => (
    <span className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-white/50 text-white text-xs font-ui uppercase tracking-[0.25em]">
        <span className="w-1.5 h-1.5 bg-amber-500" />
        {children}
    </span>
);

const footerLinkCls = 'text-zinc-200 text-sm hover:text-amber-500 transition-colors font-ui uppercase tracking-wider py-3 md:py-2';
const FooterLink = ({ href, children }) => {
    if (href.startsWith('/') && !href.includes('#')) {
        return (
            <Link to={href} className={footerLinkCls}>
                {children}
            </Link>
        );
    }
    return (
        <a href={href} className={footerLinkCls}>
            {children}
        </a>
    );
};

// ── Shared Footer ──
export const Footer = ({ links = FOOTER_NAV }) => (
    <footer className="bg-[#050505] pt-16 md:pt-24 pb-10 px-6">
        <div className="max-w-[1400px] mx-auto">
            <div className="mb-12 md:mb-20 overflow-hidden">
                <p
                    className="text-[18vw] md:text-[15vw] font-black uppercase tracking-tighter text-white/[0.15] leading-none select-none"
                    aria-hidden="true"
                >
                    COREFIX&reg;
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-10 md:gap-12 mb-12 md:mb-20 pb-12 border-b border-white/20">
                <div className="col-span-2 max-w-md">
                    <a
                        href="/"
                        className="font-ui font-black tracking-[0.18em] text-white text-base flex items-center gap-2 min-h-[44px] mb-4 md:mb-6 hover:text-amber-500 transition-colors"
                    >
                        <svg viewBox="0 0 32 32" className="w-5 h-5" aria-hidden="true">
                            <path
                                d="M16 4 L27.3 10.5 L27.3 21.5 L16 28 L4.7 21.5 L4.7 10.5 Z"
                                fill="none"
                                stroke="#F59E0B"
                                strokeWidth="2"
                            />
                        </svg>{' '}
                        COREFIX&reg;
                    </a>
                    <a
                        href={`mailto:${EMAIL}`}
                        className="block py-2.5 text-white font-bold text-base hover:text-amber-500 transition-colors"
                    >
                        HENDRIK@COREFIX.APP
                    </a>
                    <p className="text-zinc-400 text-sm leading-relaxed mt-2">
                        No street address and no phone are published.
                    </p>
                    <a
                        href={CAL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-4 text-amber-500 text-sm hover:text-white transition-colors font-ui uppercase tracking-wider py-2"
                    >
                        {CTA_LABEL}
                    </a>
                </div>

                <div className="flex flex-col gap-0 md:gap-3">
                    <span className="text-zinc-400 text-[10px] font-ui uppercase tracking-[0.25em] mb-3">Navigation</span>
                    {links.map(([link, href]) => (
                        <FooterLink key={link} href={href}>
                            {link}
                        </FooterLink>
                    ))}
                </div>
                <div className="flex flex-col gap-0 md:gap-3">
                    <span className="text-zinc-400 text-[10px] font-ui uppercase tracking-[0.25em] mb-3">Legal</span>
                    <FooterLink href="/privacy">Privacy</FooterLink>
                    <FooterLink href="/terms">Terms</FooterLink>
                </div>
                <div className="flex flex-col gap-0 md:gap-3">
                    <span className="text-zinc-400 text-[10px] font-ui uppercase tracking-[0.25em] mb-3">Social</span>
                    <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={footerLinkCls}>
                        LinkedIn
                    </a>
                    {YOUTUBE_URL && (
                        <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className={footerLinkCls}>
                            YouTube
                        </a>
                    )}
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 text-center">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 animate-pulse" />
                    <span className="font-ui text-[10px] text-zinc-300 tracking-[0.25em] uppercase">
                        System Operational · {new Date().getFullYear()}
                    </span>
                </div>
                <p className="text-zinc-400 text-[10px] font-ui uppercase tracking-[0.2em]">
                    &copy; {new Date().getFullYear()} CoreFix. All rights reserved.
                </p>
                <div className="flex gap-4 md:gap-6">
                    <a
                        href="/terms"
                        className="inline-flex items-center min-h-[44px] px-2 text-zinc-300 text-[10px] font-ui uppercase tracking-[0.2em] hover:text-amber-500 transition-colors"
                    >
                        Terms
                    </a>
                    <a
                        href="/privacy"
                        className="inline-flex items-center min-h-[44px] px-2 text-zinc-300 text-[10px] font-ui uppercase tracking-[0.2em] hover:text-amber-500 transition-colors"
                    >
                        Privacy
                    </a>
                </div>
            </div>
        </div>
    </footer>
);

// ── Shared Navbar ──
export const SiteNavbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b border-white/40 ${
                scrolled ? 'bg-[#0A0A0A]/90 backdrop-blur-xl' : 'bg-[#0A0A0A]/40 backdrop-blur-md'
            }`}
        >
            <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="font-ui font-black tracking-[0.18em] text-white text-lg flex items-center gap-3 min-h-[44px]">
                    <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
                        <path
                            d="M16 4 L27.3 10.5 L27.3 21.5 L16 28 L4.7 21.5 L4.7 10.5 Z"
                            fill="none"
                            stroke="#F59E0B"
                            strokeWidth="2"
                        />
                    </svg>
                    COREFIX&reg;
                </Link>
                <div className="hidden lg:flex items-center gap-6 text-xs font-ui font-medium text-zinc-300 uppercase tracking-[0.18em]">
                    {PRIMARY_NAV.map(([item, href]) => (
                        <Link key={item} to={href} className="hover:text-white transition-colors">
                            {item}
                        </Link>
                    ))}
                </div>
                <a
                    href={CAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:inline-flex relative items-center px-5 py-3 bg-amber-500 text-black font-semibold text-[10px] font-ui uppercase tracking-[0.12em] hover:bg-zinc-300 transition-all duration-200 group max-w-[220px] text-center leading-tight"
                >
                    <span className="absolute -top-[2px] -left-[2px] w-2.5 h-2.5 border-t-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="absolute -bottom-[2px] -right-[2px] w-2.5 h-2.5 border-b-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    {CTA_LABEL}
                </a>
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="lg:hidden text-white -mr-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                >
                    <div className="flex flex-col gap-1.5" aria-hidden="true">
                        <span
                            className={`block w-6 h-[2px] bg-white transition-transform ${
                                menuOpen ? 'rotate-45 translate-y-[5px]' : ''
                            }`}
                        />
                        <span className={`block w-6 h-[2px] bg-white transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
                        <span
                            className={`block w-6 h-[2px] bg-white transition-transform ${
                                menuOpen ? '-rotate-45 -translate-y-[5px]' : ''
                            }`}
                        />
                    </div>
                </button>
            </div>
            {menuOpen && (
                <div className="lg:hidden bg-[#0A0A0A]/95 backdrop-blur-xl border-t border-white/15 px-6 py-8 flex flex-col gap-6">
                    {PRIMARY_NAV.map(([item, href]) => (
                        <Link
                            key={item}
                            to={href}
                            onClick={() => setMenuOpen(false)}
                            className="text-zinc-300 text-lg font-ui uppercase tracking-widest hover:text-white"
                        >
                            {item}
                        </Link>
                    ))}
                    <a
                        href={CAL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMenuOpen(false)}
                        className="inline-flex items-center justify-center px-5 py-4 bg-amber-500 text-black text-sm font-ui font-bold uppercase tracking-widest hover:bg-zinc-300 transition-colors"
                    >
                        {CTA_LABEL}
                    </a>
                </div>
            )}
        </nav>
    );
};

/** Alias kept for older imports during the cutover. */
export const ServiceNavbar = SiteNavbar;
