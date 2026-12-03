import { useEffect, useRef, useState } from 'react';

/**
 * Service labels from the capabilities wheel, last shipped in
 * dbdeba1560ad788f8d4b7b5e5a838560e9e28ed1 (src/Capabilities.jsx).
 * Spin is a CSS animation. It is attached only while this section
 * intersects the viewport, and it is not attached when the visitor
 * prefers reduced motion. There is no animation frame loop.
 */
const BUILT = [
    'Conversational AI & Chatbots',
    'Customer Support Automation',
    'Voice & Call Agents',
    'Internal Ops & Admin Automation',
    'Document & Data Intelligence',
    'API & Tool Integrations',
    'Sales & Lead Qualification Agents',
    'Fine-tuned LLM Systems',
];

const TICKS = Array.from({ length: 12 }, (_, i) => i);

export default function Capabilities() {
    const ref = useRef(null);
    const [spinning, setSpinning] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node || typeof IntersectionObserver === 'undefined') return undefined;

        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        let onScreen = false;

        const sync = () => {
            setSpinning(onScreen && !media.matches);
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                onScreen = Boolean(entry?.isIntersecting);
                sync();
            },
            { threshold: 0.2 }
        );

        observer.observe(node);
        media.addEventListener('change', sync);

        return () => {
            observer.disconnect();
            media.removeEventListener('change', sync);
        };
    }, []);

    return (
        <section ref={ref} className="mt-16 md:mt-24" aria-labelledby="built-heading">
            <h2 id="built-heading" className="text-2xl md:text-3xl font-bold text-white tracking-[-0.02em] mb-4">
                Already built
            </h2>
            <p className="text-zinc-300 text-sm md:text-base leading-relaxed max-w-2xl mb-10">
                Services and tools I have already built.
            </p>

            <div className="cap-stage">
                <div className="cap-knob-slot mb-10 md:mb-0 flex justify-center">
                    <div
                        className={`allow-round relative w-40 h-40 md:w-48 md:h-48 ${spinning ? 'cap-knob-spin' : ''}`}
                        aria-hidden="true"
                    >
                        {TICKS.map((tick) => (
                            <span
                                key={tick}
                                className="absolute left-1/2 top-0 h-1/2 w-px origin-bottom bg-white/25"
                                style={{ transform: `translateX(-50%) rotate(${tick * 30}deg)` }}
                            />
                        ))}
                        <div className="allow-round absolute inset-5 bg-[#0A0A0A] border border-white/30 flex items-center justify-center">
                            <span className="absolute top-3 w-1.5 h-5 bg-amber-500" />
                            <span className="font-ui text-[9px] text-zinc-400 tracking-[0.25em] mt-4">LEVEL</span>
                        </div>
                    </div>
                </div>

                <ul className="cap-orbit grid grid-cols-1 sm:grid-cols-2 gap-2 list-none p-0 m-0">
                    {BUILT.map((label) => (
                        <li key={label}>
                            <span className="flex items-center gap-2 min-h-[44px] px-3 py-2 bg-black/60 border border-white/30 text-white text-[10px] md:text-xs font-ui uppercase tracking-[0.12em]">
                                <span className="w-1.5 h-1.5 bg-amber-500 flex-shrink-0" />
                                {label}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
