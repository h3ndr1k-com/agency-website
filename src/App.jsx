import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight, ArrowUpRight } from 'lucide-react';
import SeoHead from './SeoHead.jsx';
import LogosBand from './LogosBand.jsx';
import KineticGrid from './KineticGrid.jsx';
import {
    SiteNavbar,
    Footer,
    GridOverlay,
    SectionLabel,
    BookingCta,
    CornerButton,
} from './shared.jsx';
import { OFFER_STEPS, PROOF_CASES, INSIGHTS, HOME_FAQS, CAL_URL } from './seo.js';
import VoiceBookingConsole from './VoiceBookingConsole.jsx';

gsap.registerPlugin(ScrollTrigger);

const heroCtaClass =
    'justify-center text-center shadow-lg text-[13px] px-9 py-5';

// LCP: hero H1 + subhead render visible immediately (no opacity-0 GSAP entrance).
const Hero = () => {
    const ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.hero-chrome', {
                y: 20,
                opacity: 0,
                duration: 0.7,
                stagger: 0.08,
                ease: 'power2.out',
                delay: 0.15,
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={ref}
            className="relative min-h-[100svh] flex flex-col justify-end pb-12 md:pb-20 overflow-hidden pt-28 md:pt-32"
        >
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage:
                        'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=60&auto=format&fit=crop)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'grayscale(100%) contrast(1.1)',
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0A0A]/30 to-[#0A0A0A] z-10 pointer-events-none" />
            <GridOverlay />

            <div className="relative z-40 max-w-[1400px] mx-auto px-6 w-full">
                <p className="mb-4 md:mb-6 pl-1 text-amber-500 text-xs md:text-sm font-semibold tracking-[0.3em] uppercase">
                    AI Consulting Audit
                </p>
                <h1 className="font-display leading-[0.9] tracking-[0.01em] uppercase text-white">
                    <span className="block text-[12vw] md:text-[8vw] lg:text-[6.5vw]">
                        Find the leaks.
                    </span>
                    <span className="block text-[12vw] md:text-[8vw] lg:text-[6.5vw] text-zinc-300">
                        Price the fix.
                    </span>
                </h1>
                <p className="mt-6 md:mt-8 max-w-2xl text-zinc-200 text-sm md:text-base leading-relaxed">
                    A paid AI Consulting Audit, $5,000 to $10,000. Hendrik interviews the owner and key people, maps
                    where manual work and spreadsheets leak money, and delivers a scorecard with the cost of each
                    problem and the ROI of fixing it. The audit stands on its own. Manufacturers first. Other
                    established businesses are welcome.
                </p>
            </div>

            {/* Below the headline in flow layout; pinned top-right on large screens (see .hero-actions).
                No opacity animation: CTAs must stay visible without waiting on GSAP. */}
            <div className="hero-actions">
                <div className="hero-cta flex">
                    <BookingCta tone="grey" className={heroCtaClass} />
                </div>
            </div>
        </section>
    );
};

const Process = () => {
    const ref = useRef(null);
    const marqueeRef = useRef(null);
    const [activeStep, setActiveStep] = useState(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.proc-step', {
                scrollTrigger: { trigger: '.proc-grid', start: 'top 75%' },
                y: 60,
                opacity: 0,
                duration: 0.9,
                stagger: 0.12,
                ease: 'power3.out',
            });
            gsap.to(marqueeRef.current, {
                xPercent: -50,
                duration: 25,
                repeat: -1,
                ease: 'none',
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section
            id="how"
            ref={ref}
            className="relative py-24 md:py-32 overflow-hidden border-y border-white/30"
        >
            <KineticGrid />
            <div className="relative z-10 mb-12 md:mb-20 overflow-hidden">
                <div ref={marqueeRef} className="flex whitespace-nowrap">
                    {Array(6)
                        .fill(null)
                        .map((_, i) => (
                            <span
                                key={i}
                                className="text-[6rem] md:text-[16rem] font-display uppercase tracking-tight text-white mx-2 select-none leading-none"
                            >
                                HOW IT WORKS &bull;
                            </span>
                        ))}
                </div>
            </div>

            <div className="relative z-10 max-w-[1400px] mx-auto px-6 mb-12">
                <SectionLabel>How it works</SectionLabel>
                <p className="mt-6 text-zinc-300 text-sm md:text-base max-w-2xl leading-relaxed">
                    Three parts. Then you have a scorecard you can act on, or file. You can stop there.
                </p>
            </div>

            <div className="relative z-10 proc-grid max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {OFFER_STEPS.map((step, i) => (
                    <button
                        key={step.num}
                        type="button"
                        onClick={() => setActiveStep(activeStep === i ? null : i)}
                        className={`proc-step h-full flex flex-col text-left w-full p-8 md:p-10 bg-[#0A0A0A]/90 border transition-colors group ${
                            activeStep === i
                                ? 'border-amber-500 bg-[#111]/95'
                                : 'border-white/50 hover:border-amber-500 hover:bg-[#111]/95'
                        }`}
                    >
                        <div className="flex items-start justify-between mb-6">
                            <span className="text-[10px] font-ui font-bold uppercase tracking-[0.25em] text-amber-500">
                                · {step.num}
                            </span>
                            <span
                                className={`text-xl leading-none transition-transform duration-300 ${
                                    activeStep === i
                                        ? 'text-amber-500 rotate-45'
                                        : 'text-zinc-400 group-hover:text-white'
                                }`}
                            >
                                +
                            </span>
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">{step.title}</h3>
                        <p className="text-zinc-300 text-sm leading-relaxed max-w-md">{step.desc}</p>
                        <div
                            className={`overflow-hidden transition-all duration-350 ${
                                activeStep === i ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                            }`}
                        >
                            <ul className="mt-6 pt-6 border-t border-white/20 space-y-3">
                                {step.details.map((d) => (
                                    <li key={d} className="flex items-start gap-3 text-zinc-300 text-sm">
                                        <span className="w-1 h-1 bg-amber-500 mt-2 flex-shrink-0" />
                                        {d}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </button>
                ))}
            </div>

            <div className="relative z-10 max-w-[1400px] mx-auto px-6 mt-16 text-center">
                <p className="text-zinc-300 text-sm mb-6 max-w-xl mx-auto">
                    Start with a 20 minute scope call. You can stop after the call.
                </p>
                <div className="flex flex-wrap gap-4 justify-center items-center">
                    <BookingCta />
                    <CornerButton to="/services" filled={false}>
                        Full process <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </CornerButton>
                </div>
            </div>
        </section>
    );
};

const AuditOffer = () => (
    <section id="audit" className="py-24 md:py-32 border-b border-white/15">
        <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
                <SectionLabel>The audit</SectionLabel>
                <h2 className="mt-8 text-4xl md:text-6xl font-bold text-white tracking-[-0.03em] leading-[0.95] max-w-3xl">
                    A scorecard you can keep.
                </h2>
                <p className="mt-6 text-zinc-300 text-sm md:text-base leading-relaxed max-w-2xl">
                    Hendrik interviews the owner and the key people. He maps where manual work and spreadsheets leak
                    money. The deliverable is a scorecard: the cost of each problem, and the ROI of fixing it.
                </p>
                <p className="mt-4 text-zinc-300 text-sm md:text-base leading-relaxed max-w-2xl">
                    The audit stands on its own. You can stop when you have the scorecard. Automations, voice agents,
                    and custom tools are optional. They are sold separately, after the audit, only if you want them.
                </p>
                <p className="mt-4 text-zinc-300 text-sm md:text-base leading-relaxed max-w-2xl">
                    Manufacturers are the first audience. The same audit fits other established businesses that still
                    run on manual steps and spreadsheets.
                </p>
                <div className="mt-8">
                    <BookingCta />
                </div>
            </div>
            <div className="lg:col-span-5 flex">
                <div className="w-full border border-amber-500 bg-[#111] p-8 md:p-10 flex flex-col justify-between">
                    <p className="text-[10px] font-ui font-bold uppercase tracking-[0.25em] text-amber-500">
                        Paid audit
                    </p>
                    <p className="mt-6 text-5xl md:text-6xl font-black text-white tracking-[-0.04em] leading-none">
                        $5k to $10k
                    </p>
                    <p className="mt-6 text-zinc-300 text-sm leading-relaxed">
                        $5,000 to $10,000. The range is for the audit. Scope is confirmed on the call before you buy.
                        Implementation is not included in this price.
                    </p>
                </div>
            </div>
        </div>
    </section>
);

const WhyMe = () => {
    const ref = useRef(null);
    const attributes = ['Manufacturers', 'Other firms', 'Remote', 'Scorecard'];

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.why-el', {
                scrollTrigger: { trigger: ref.current, start: 'top 60%' },
                y: 50,
                opacity: 0,
                duration: 0.9,
                stagger: 0.1,
                ease: 'power3.out',
            });
            gsap.from('.why-img', {
                scrollTrigger: { trigger: ref.current, start: 'top 60%' },
                scale: 1.15,
                opacity: 0,
                duration: 1.4,
                ease: 'power3.out',
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={ref} className="py-24 md:py-40 relative overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
                <div>
                    <div className="why-el mb-8">
                        <SectionLabel>Who it is for</SectionLabel>
                    </div>
                    <h2 className="why-el text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-[-0.04em] mb-8 leading-[0.85] uppercase">
                        Manufacturers<br />first.
                    </h2>
                    <p className="why-el text-zinc-400 text-sm md:text-base leading-relaxed mb-12 max-w-lg">
                        Owners and operations leaders of established businesses above 500k a year, with a team, in the
                        US and English-speaking Canada. Other established businesses are welcome. If you need an
                        enterprise programme, I am not the right fit.
                    </p>
                    <div className="why-el flex flex-wrap gap-2">
                        {attributes.map((attr) => (
                            <span
                                key={attr}
                                className="px-4 py-2 text-[11px] font-ui uppercase tracking-[0.18em] text-zinc-300 border border-zinc-600 bg-white/[0.02] hover:bg-amber-500 hover:text-black hover:border-amber-500 transition-colors cursor-default"
                            >
                                {attr}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="why-img relative group">
                    <div className="aspect-[3/4] overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=60&auto=format&fit=crop"
                            srcSet="https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=60&auto=format&fit=crop 600w, https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=60&auto=format&fit=crop 900w"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            width={800}
                            height={1067}
                            alt=""
                            loading="lazy"
                            className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                        />
                    </div>
                    <div className="absolute top-6 left-6 right-6 flex justify-between text-[10px] font-ui uppercase tracking-[0.25em] text-white/60">
                        <span>// FOCUS</span>
                        <span>2026</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

const FAQ = () => {
    const [open, setOpen] = useState(null);

    return (
        <section className="py-24 md:py-32 bg-[#0A0A0A] relative overflow-hidden border-y border-white/15">
            <div className="max-w-[1400px] mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-12 md:gap-6">
                    <div className="flex flex-col justify-between">
                        <div>
                            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display text-white tracking-tight leading-[0.95] uppercase mb-8">
                                Q and A
                            </h2>
                            <p className="text-zinc-300 text-sm leading-relaxed max-w-md">
                                Plain answers. No invented client counts. You can stop after the scope call.
                            </p>
                        </div>
                        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                            <span className="text-white font-display text-2xl md:text-3xl uppercase">Still unclear?</span>
                            <BookingCta />
                        </div>
                    </div>

                    <div>
                        {HOME_FAQS.map((faq, i) => (
                            <div key={faq.q} className="border-b border-white/20 last:border-0">
                                <button
                                    type="button"
                                    onClick={() => setOpen(open === i ? null : i)}
                                    className="w-full flex items-center justify-between py-5 md:py-6 text-left group"
                                >
                                    <span className="text-white text-[11px] md:text-xs font-ui font-semibold uppercase tracking-[0.12em] pr-6 leading-snug">
                                        {faq.q}
                                    </span>
                                    <span
                                        className={`text-lg flex-shrink-0 transition-transform duration-300 ${
                                            open === i
                                                ? 'text-amber-500 rotate-45'
                                                : 'text-zinc-400 group-hover:text-white'
                                        }`}
                                    >
                                        +
                                    </span>
                                </button>
                                <div
                                    className={`overflow-hidden transition-all duration-500 ${
                                        open === i ? 'max-h-64 pb-5' : 'max-h-0'
                                    }`}
                                >
                                    <p className="text-zinc-300 text-sm leading-relaxed pr-8">{faq.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const Proof = () => (
    <section id="proof" className="py-24 md:py-32 border-y border-white/15">
        <div className="max-w-[1400px] mx-auto px-6">
            <SectionLabel>Examples</SectionLabel>
            <h2 className="mt-8 text-4xl md:text-6xl font-bold text-white tracking-[-0.03em] leading-[0.95] max-w-3xl">
                Builds, not the offer.
            </h2>
            <p className="mt-6 text-zinc-300 text-sm md:text-base leading-relaxed max-w-2xl">
                These are examples of implementation. They support the audit. They are not what this page sells. No
                client counts and no results are invented here.
            </p>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                {PROOF_CASES.map((item) => (
                    <article key={item.title} className="p-8 bg-[#0A0A0A] border border-white/40">
                        <h3 className="text-2xl font-bold text-white tracking-tight mb-4">{item.title}</h3>
                        <p className="text-zinc-300 text-sm leading-relaxed">{item.desc}</p>
                    </article>
                ))}
            </div>
            <p className="mt-8 text-zinc-400 text-sm max-w-2xl">
                Manufacturers can also take the short readiness quiz. It emails a score. It is not the paid audit.{' '}
                <Link to="/ai-ready" className="text-amber-500 hover:text-white">
                    AI readiness quiz
                </Link>
                .
            </p>
        </div>
    </section>
);

const GuidesPreview = () => {
    const ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.article-card', {
                scrollTrigger: { trigger: ref.current, start: 'top 70%' },
                y: 50,
                opacity: 0,
                duration: 0.9,
                stagger: 0.12,
                ease: 'power3.out',
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section id="insights" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
            <KineticGrid />
            <div className="relative z-10 max-w-[1400px] mx-auto px-6">
                <div className="mb-8">
                    <SectionLabel>Guides</SectionLabel>
                </div>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white tracking-[-0.02em] leading-[1.05]">
                        Practical notes, <span className="text-zinc-400">not a news feed.</span>
                    </h2>
                    <Link
                        to="/insights"
                        className="inline-flex items-center gap-2 text-amber-500 text-xs font-ui uppercase tracking-[0.2em] hover:text-white"
                    >
                        All guides <ArrowUpRight size={14} />
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {INSIGHTS.map((a) => (
                        <Link
                            key={a.path}
                            to={a.path}
                            className="article-card group p-8 md:p-10 bg-[#0A0A0A]/90 border border-white/25 hover:border-amber-500 transition-colors block"
                        >
                            <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-amber-500 transition-colors">
                                {a.listTitle}
                            </h3>
                            <p className="text-zinc-400 text-sm leading-relaxed">{a.blurb}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Contact = () => {
    const ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.contact-el', {
                scrollTrigger: { trigger: ref.current, start: 'top 65%' },
                y: 40,
                opacity: 0,
                duration: 0.9,
                stagger: 0.08,
                ease: 'power3.out',
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section id="contact" ref={ref} className="py-24 md:py-40 border-t border-white/15 relative overflow-hidden">
            <div
                className="absolute inset-0 z-0"
                aria-hidden
            >
                <picture>
                    <source
                        type="image/webp"
                        srcSet="/img/ai-ops-fog-640.webp 640w, /img/ai-ops-fog-960.webp 960w"
                        sizes="100vw"
                    />
                    <img
                        src="/img/ai-ops-fog-960.jpg"
                        srcSet="/img/ai-ops-fog-640.jpg 640w, /img/ai-ops-fog-960.jpg 960w"
                        sizes="100vw"
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover grayscale contrast-[1.05]"
                        loading="lazy"
                        decoding="async"
                    />
                </picture>
                <div className="absolute inset-0 bg-[#0A0A0A]/62" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/95 via-[#0A0A0A]/35 to-[#0A0A0A]/50" />
            </div>
            <div className="max-w-[1400px] mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
                    <div>
                        <div className="contact-el mb-8">
                            <SectionLabel>Next step</SectionLabel>
                        </div>
                        <h2 className="contact-el text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-[-0.03em] mb-8 leading-[0.95]">
                            Book a 20 minute<br />
                            <span className="text-zinc-400">scope call</span>
                        </h2>
                        <p className="contact-el text-zinc-400 text-sm md:text-base max-w-md mb-8">
                            A 20 minute scope call to see if the audit fits. You can stop there. The voice demo beside this is
                            an example of a build. It is not the audit.
                        </p>
                        <div className="contact-el">
                            <BookingCta className="justify-center" />
                            <a
                                href={CAL_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sr-only"
                            >
                                Open calendar
                            </a>
                        </div>
                    </div>
                    <div className="contact-el w-full">
                        <VoiceBookingConsole />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default function App() {
    return (
        <div className="w-full min-h-screen font-sans bg-[#0A0A0A] text-white selection:bg-amber-500 selection:text-black relative">
            <SeoHead path="/" />
            <SiteNavbar />
            <main>
                <Hero />
                <LogosBand />
                <AuditOffer />
                <Process />
                <WhyMe />
                <Proof />
                <GuidesPreview />
                <Contact />
                <FAQ />
            </main>
            <Footer />
        </div>
    );
}
