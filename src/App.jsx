import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight, ArrowUpRight } from 'lucide-react';
import SeoHead from './SeoHead.jsx';
import {
    SiteNavbar,
    Footer,
    SectionGrid,
    GridOverlay,
    SectionLabel,
    BookingCta,
    CornerButton,
} from './shared.jsx';
import {
    AUDIT_PRICE_VISIBLE,
    SETUP_PRICE,
    MONTHLY_PRICE,
    OFFER_STEPS,
    INSIGHTS,
} from './seo.js';

gsap.registerPlugin(ScrollTrigger);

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
                <p className="hero-chrome text-[10px] md:text-xs font-ui uppercase tracking-[0.25em] text-amber-500 mb-6">
                    Hendrik Kaiser, AI Growth Architect
                </p>
                <h1 className="font-display leading-[0.95] tracking-[0.01em] uppercase text-white max-w-5xl">
                    <span className="block text-[9vw] md:text-[5.5vw] lg:text-[4.5vw]">
                        Get AI working in your business,{' '}
                    </span>
                    <span className="block text-[9vw] md:text-[5.5vw] lg:text-[4.5vw] text-zinc-300">
                        without hiring a developer.
                    </span>
                </h1>
            </div>

            <div className="relative z-40 max-w-[1400px] mx-auto px-6 w-full">
                <div className="grid md:grid-cols-2 gap-8 mt-10 md:mt-14 items-end">
                    <p className="max-w-xl text-zinc-200 text-sm md:text-base leading-relaxed pl-2">
                        I work 1:1, remotely, with owners and leadership teams of established businesses above 500k a
                        year in the US and English-speaking Canada.
                    </p>
                    <div className="hero-chrome flex md:justify-end gap-3 flex-wrap items-end">
                        <CornerButton to="/services">
                            How I work <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </CornerButton>
                        <div className="flex flex-col items-start md:items-end gap-2">
                            <BookingCta className="text-[11px] px-6 py-4 max-w-xs text-center" />
                            <Link
                                to="/ai-ready"
                                className="text-zinc-400 text-sm hover:text-white transition-colors underline-offset-4 hover:underline"
                            >
                                or take the quiz
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Opening = () => (
    <section className="py-20 md:py-28 border-b border-white/15">
        <div className="max-w-[1400px] mx-auto px-6">
            <p className="text-zinc-200 text-base md:text-lg leading-relaxed max-w-3xl">
                I help owners and leadership teams of established businesses above 500k a year get AI into the day-to-day
                work, without hiring a developer. I start with a free 30-minute AI interview. If it is a fit, the next
                step is a paid audit starting at {AUDIT_PRICE_VISIBLE}. After that I can set up the first system and stay
                on with a monthly check-in.
            </p>
        </div>
    </section>
);

const HowItWorks = () => {
    const ref = useRef(null);
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.step-card', {
                scrollTrigger: { trigger: ref.current, start: 'top 70%' },
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power3.out',
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section id="how" ref={ref} className="py-24 md:py-32 relative overflow-hidden">
            <SectionGrid />
            <div className="relative z-10 max-w-[1400px] mx-auto px-6">
                <div className="mb-8">
                    <SectionLabel>How it works</SectionLabel>
                </div>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white tracking-[-0.02em] max-w-2xl leading-[1.05]">
                        Interview, audit, setup, monthly.
                    </h2>
                    <Link
                        to="/services"
                        className="inline-flex items-center gap-2 text-amber-500 text-xs font-ui uppercase tracking-[0.2em] hover:text-white"
                    >
                        Full process <ArrowUpRight size={14} />
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {OFFER_STEPS.map((step) => (
                        <div
                            key={step.num}
                            className="step-card p-8 bg-[#0A0A0A] border border-white/50 hover:border-amber-500 transition-colors"
                        >
                            <span className="text-[10px] font-ui font-bold uppercase tracking-[0.25em] text-amber-500">
                                {step.num}
                            </span>
                            <h3 className="text-xl font-bold text-white mt-4 mb-2">{step.title}</h3>
                            <p className="text-amber-500/90 text-xs font-mono mb-3">{step.price}</p>
                            <p className="text-zinc-300 text-sm leading-relaxed">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const WhoFor = () => (
    <section className="py-24 md:py-32 border-y border-white/15">
        <div className="max-w-[1400px] mx-auto px-6">
            <div className="mb-8">
                <SectionLabel>Who it is for</SectionLabel>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-[-0.02em] mb-8 max-w-3xl leading-[1.05]">
                Established firms above 500k a year.
            </h2>
            <p className="text-zinc-300 text-sm md:text-base max-w-2xl leading-relaxed mb-12">
                Owners and leadership teams with people on staff, in the US and English-speaking Canada. If you need an
                enterprise transformation programme, I am not the right fit.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
                <Link
                    to="/services"
                    className="group p-8 md:p-10 border border-white/50 hover:border-amber-500 bg-[#0A0A0A] hover:bg-[#111] transition-colors"
                >
                    <h3 className="text-2xl font-bold text-white mb-3 flex items-center justify-between gap-4">
                        How I work
                        <ArrowUpRight className="text-zinc-400 group-hover:text-amber-500 transition-colors" size={20} />
                    </h3>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                        Free interview, paid audit, then optional setup and a monthly check-in. One clear plan, not a
                        pile of tools.
                    </p>
                </Link>
                <Link
                    to="/ai-ready"
                    className="group p-8 md:p-10 border border-white/50 hover:border-amber-500 bg-[#0A0A0A] hover:bg-[#111] transition-colors"
                >
                    <h3 className="text-2xl font-bold text-white mb-3 flex items-center justify-between gap-4">
                        Check your readiness
                        <ArrowUpRight className="text-zinc-400 group-hover:text-amber-500 transition-colors" size={20} />
                    </h3>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                        A short questionnaire that scores how ready your business is for AI.
                    </p>
                </Link>
            </div>
        </div>
    </section>
);

const WhoIAm = () => {
    const ref = useRef(null);
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.about-card',
                { y: 40, opacity: 0 },
                {
                    scrollTrigger: { trigger: ref.current, start: 'top 65%' },
                    y: 0,
                    opacity: 1,
                    duration: 0.9,
                    ease: 'power3.out',
                }
            );
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section id="about" ref={ref} className="py-24 md:py-32 relative overflow-hidden">
            <SectionGrid />
            <div className="relative z-10 max-w-[1400px] mx-auto px-6">
                <div className="mb-8">
                    <SectionLabel>Who I am</SectionLabel>
                </div>
                <div className="grid lg:grid-cols-2 gap-10 items-center">
                    <div className="about-card relative aspect-[3/4] max-w-md overflow-hidden border border-white/20">
                        <img
                            src="/Hendrik.jpg"
                            alt="Hendrik Kaiser, AI Growth Architect at CoreFix"
                            width={800}
                            height={1067}
                            className="absolute inset-0 w-full h-full object-cover object-top grayscale"
                            loading="lazy"
                            decoding="async"
                        />
                    </div>
                    <div>
                        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-[-0.02em] mb-6 leading-[1.05]">
                            I am Hendrik Kaiser.
                        </h2>
                        <p className="text-zinc-300 text-sm md:text-base leading-relaxed max-w-lg mb-8">
                            I work 1:1, under the name CoreFix, with owners and leadership teams of established
                            businesses above 500k a year. No invented metrics, no team photo of people who do not exist.
                        </p>
                        <Link
                            to="/about"
                            className="inline-flex items-center gap-2 text-amber-500 text-xs font-ui uppercase tracking-[0.2em] hover:text-white mb-10"
                        >
                            More about me <ArrowUpRight size={14} />
                        </Link>
                        <div>
                            <BookingCta />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const WhatItCosts = () => (
    <section className="py-24 md:py-32 border-y border-white/15">
        <div className="max-w-[1400px] mx-auto px-6">
            <div className="mb-8">
                <SectionLabel>What it costs</SectionLabel>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-[-0.02em] mb-6 max-w-3xl leading-[1.05]">
                Free interview. Audit from {AUDIT_PRICE_VISIBLE}.
            </h2>
            <p className="text-zinc-300 text-sm md:text-base max-w-2xl leading-relaxed mb-10">
                The interview is free. The audit starts at {AUDIT_PRICE_VISIBLE}. Setup ({SETUP_PRICE}) and monthly (
                {MONTHLY_PRICE}) prices will be published when they are set. Prices are in CAD. How US clients are
                invoiced is confirmed on the call.
            </p>
            <div className="flex flex-wrap gap-4">
                <CornerButton to="/pricing">
                    Full pricing <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </CornerButton>
                <BookingCta filled={false} />
            </div>
        </div>
    </section>
);

const GuidesPreview = () => (
    <section className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6">
            <div className="mb-8">
                <SectionLabel>Guides</SectionLabel>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <h2 className="text-3xl md:text-5xl font-bold text-white tracking-[-0.02em] leading-[1.05]">
                    Practical notes, not a news feed.
                </h2>
                <Link
                    to="/insights"
                    className="inline-flex items-center gap-2 text-amber-500 text-xs font-ui uppercase tracking-[0.2em] hover:text-white"
                >
                    All guides <ArrowUpRight size={14} />
                </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {INSIGHTS.slice(0, 3).map((a) => (
                    <Link
                        key={a.path}
                        to={a.path}
                        className="group p-8 border border-white/25 hover:border-amber-500 bg-[#0A0A0A] transition-colors"
                    >
                        <h3 className="text-lg font-bold text-white mb-3 group-hover:text-amber-500 transition-colors">
                            {a.listTitle}
                        </h3>
                        <p className="text-zinc-400 text-sm leading-relaxed">{a.blurb}</p>
                    </Link>
                ))}
            </div>
        </div>
    </section>
);

const FinalCta = () => (
    <section className="py-24 md:py-32 relative overflow-hidden">
        <SectionGrid />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-[-0.02em] mb-6">
                Book the free interview.
            </h2>
            <p className="text-zinc-300 text-sm md:text-base max-w-xl mx-auto mb-10">
                Thirty minutes. You can stop there. If we continue, the next step is a written audit.
            </p>
            <BookingCta className="mx-auto" />
        </div>
    </section>
);

export default function App() {
    return (
        <div className="w-full min-h-screen font-sans bg-[#0A0A0A] text-white selection:bg-amber-500 selection:text-black relative">
            <SeoHead path="/" />
            <SiteNavbar />
            <Hero />
            <Opening />
            <HowItWorks />
            <WhoFor />
            <WhoIAm />
            <WhatItCosts />
            <GuidesPreview />
            <FinalCta />
            <Footer />
        </div>
    );
}
