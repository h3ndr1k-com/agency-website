import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { motion, useMotionValue, useMotionValueEvent, useSpring, useTransform } from 'motion/react';

/**
 * Drag-and-scroll capabilities wheel from dbdeba1560ad788f8d4b7b5e5a838560e9e28ed1.
 * Spinning the dial reveals the next label. The spring only runs while the
 * value is moving. Nothing is scheduled while the section is off screen,
 * and reduced motion shows every label with the dial still.
 */
const CAPABILITIES = [
    'Conversational AI & Chatbots',
    'Customer Support Automation',
    'Voice & Call Agents',
    'Internal Ops & Admin Automation',
    'Document & Data Intelligence',
    'API & Tool Integrations',
    'Sales & Lead Qualification Agents',
    'Fine-tuned LLM Systems',
];

const MIN_DEG = -135;
const MAX_DEG = 135;
const MID_DEG = 0;
const TOTAL_TICKS = 40;
const DEGREES_PER_TICK = (MAX_DEG - MIN_DEG) / TOTAL_TICKS;
const AXIS_THRESHOLD = 10;

const POSITIONS = [
    { top: '12%', left: '5%' },
    { top: '12%', right: '5%' },
    { top: '32%', left: '4%' },
    { top: '32%', right: '4%' },
    { top: '56%', left: '6%' },
    { top: '56%', right: '6%' },
    { top: '78%', left: '10%' },
    { top: '78%', right: '10%' },
];

function KnobTick({ currentRotation, angle }) {
    const opacity = useTransform(currentRotation, (r) => (r >= angle ? 1 : 0.2));
    const color = useTransform(currentRotation, (r) => (r >= angle ? '#F59E0B' : '#404040'));
    return <motion.div style={{ backgroundColor: color, opacity }} className="w-1 h-2.5" />;
}

function KnobDisplay({ value }) {
    const [display, setDisplay] = useState(0);
    useMotionValueEvent(value, 'change', (v) => setDisplay(Math.round(v)));
    return (
        <span className="font-ui text-2xl text-amber-500 font-black tabular-nums tracking-widest">
            {display.toString().padStart(3, '0')}
            <span className="text-sm text-zinc-400 ml-1">%</span>
        </span>
    );
}

export default function Capabilities() {
    const stageRef = useRef(null);
    const knobRef = useRef(null);
    const dragModeRef = useRef(null);
    const startPtrRef = useRef({ x: 0, y: 0, id: null });
    const nudgedRef = useRef(false);
    const onScreenRef = useRef(false);
    const reduceRef = useRef(false);

    const [isDragging, setIsDragging] = useState(false);
    const [onScreen, setOnScreen] = useState(false);
    const [reduceMotion, setReduceMotion] = useState(false);
    const [revealCount, setRevealCount] = useState(Math.floor(CAPABILITIES.length / 2));

    const rawRotation = useMotionValue(MID_DEG);
    const snappedRotation = useMotionValue(MID_DEG);
    const smoothRotation = useSpring(snappedRotation, { stiffness: 400, damping: 35, mass: 0.8 });
    const displayValue = useTransform(smoothRotation, [MIN_DEG, MAX_DEG], [0, 100]);
    const lightOpacity = useTransform(rawRotation, [MIN_DEG, MAX_DEG], [0.02, 0.35]);
    const indicatorShadow = useTransform(rawRotation, (r) => `0 0 ${Math.max(5, (r + 135) / 10)}px #F59E0B`);

    const setRotation = useCallback(
        (degs) => {
            const next = Math.min(MAX_DEG, Math.max(MIN_DEG, degs));
            rawRotation.set(next);
            snappedRotation.set(Math.round(next / DEGREES_PER_TICK) * DEGREES_PER_TICK);
        },
        [rawRotation, snappedRotation]
    );

    const applyRotationFromPoint = useCallback(
        (clientX, clientY) => {
            if (!knobRef.current) return;
            const rect = knobRef.current.getBoundingClientRect();
            const x = clientX - (rect.left + rect.width / 2);
            const y = clientY - (rect.top + rect.height / 2);
            let degs = Math.atan2(y, x) * (180 / Math.PI) + 90;
            if (degs > 180) degs -= 360;
            setRotation(degs);
        },
        [setRotation]
    );

    const endDrag = useCallback((target, pointerId) => {
        dragModeRef.current = null;
        setIsDragging(false);
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        document.body.style.touchAction = '';
        try {
            if (target && pointerId != null && target.hasPointerCapture?.(pointerId)) {
                target.releasePointerCapture(pointerId);
            }
        } catch {
            /* already released */
        }
    }, []);

    const handlePointerDown = useCallback((event) => {
        if (reduceMotion) return;
        if (event.button != null && event.button !== 0) return;
        dragModeRef.current = null;
        startPtrRef.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
        setIsDragging(true);
        document.body.style.cursor = 'grabbing';
        document.body.style.userSelect = 'none';
        try {
            event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
            /* older browsers */
        }
    }, [reduceMotion]);

    useMotionValueEvent(displayValue, 'change', (v) => {
        if (reduceMotion) return;
        setRevealCount(Math.round((v / 100) * CAPABILITIES.length));
    });

    useEffect(() => {
        const node = stageRef.current;
        if (!node || typeof IntersectionObserver === 'undefined') return undefined;
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        const syncReduce = () => {
            reduceRef.current = media.matches;
            setReduceMotion(media.matches);
        };
        syncReduce();
        const observer = new IntersectionObserver(
            ([entry]) => {
                const visible = Boolean(entry?.isIntersecting);
                onScreenRef.current = visible;
                setOnScreen(visible);
            },
            { threshold: 0.15 }
        );
        observer.observe(node);
        media.addEventListener('change', syncReduce);
        return () => {
            observer.disconnect();
            media.removeEventListener('change', syncReduce);
        };
    }, []);

    useEffect(() => {
        if (reduceMotion) setRevealCount(CAPABILITIES.length);
    }, [reduceMotion]);

    useEffect(() => {
        if (!isDragging) return undefined;

        const handlePointerMove = (event) => {
            const start = startPtrRef.current;
            if (start.id != null && event.pointerId !== start.id) return;
            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;
            if (dragModeRef.current == null) {
                if (Math.hypot(dx, dy) < AXIS_THRESHOLD) return;
                if (Math.abs(dy) > Math.abs(dx) * 1.15) {
                    dragModeRef.current = 'scroll';
                    endDrag(knobRef.current, start.id);
                    return;
                }
                dragModeRef.current = 'spin';
                document.body.style.touchAction = 'none';
            }
            if (dragModeRef.current !== 'spin') return;
            if (event.cancelable) event.preventDefault();
            applyRotationFromPoint(event.clientX, event.clientY);
        };

        const handlePointerUp = (event) => {
            const start = startPtrRef.current;
            if (start.id != null && event.pointerId !== start.id) return;
            endDrag(knobRef.current || event.target, event.pointerId);
        };

        window.addEventListener('pointermove', handlePointerMove, { passive: false });
        window.addEventListener('pointerup', handlePointerUp);
        window.addEventListener('pointercancel', handlePointerUp);
        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerup', handlePointerUp);
            window.removeEventListener('pointercancel', handlePointerUp);
        };
    }, [isDragging, applyRotationFromPoint, endDrag]);

    // The dial follows page scroll position. It never intercepts the wheel or
    // trackpad, so the page always scrolls normally (no stalls, no stuck inertia).
    useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return undefined;
        let frame = 0;
        const update = () => {
            frame = 0;
            if (reduceRef.current || dragModeRef.current === 'spin') return;
            const rect = stage.getBoundingClientRect();
            const vh = window.innerHeight;
            const p = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (vh * 0.35 + rect.height)));
            setRotation(MIN_DEG + p * (MAX_DEG - MIN_DEG));
        };
        const onScroll = () => {
            if (!onScreenRef.current || frame) return;
            frame = requestAnimationFrame(update);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [setRotation]);

    useEffect(() => {
        if (!onScreen || reduceMotion || isDragging || nudgedRef.current) return undefined;
        const nudge = MID_DEG + DEGREES_PER_TICK * 2;
        const out = setTimeout(() => {
            nudgedRef.current = true;
            snappedRotation.set(nudge);
        }, 600);
        const back = setTimeout(() => snappedRotation.set(MID_DEG), 1000);
        return () => {
            clearTimeout(out);
            clearTimeout(back);
        };
    }, [onScreen, reduceMotion, isDragging, snappedRotation]);

    const ticks = Array.from({ length: TOTAL_TICKS + 1 });

    return (
        <section
            ref={stageRef}
            className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden mt-16 md:mt-24"
            aria-labelledby="built-heading"
        >
            <div className="max-w-[1400px] mx-auto px-6">
                <h2 id="built-heading" className="text-2xl md:text-3xl font-bold text-white tracking-[-0.02em] mb-4">
                    Already built
                </h2>
                <p className="text-zinc-300 text-sm md:text-base leading-relaxed max-w-2xl">
                    Services and tools I have already built. Scroll the page or drag the dial to bring the next one in.
                </p>
            </div>

            <div className="relative mt-8 min-h-[720px] md:min-h-[78vh]">
                <img
                    src="/img/mountain-path-1920.jpg"
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover grayscale contrast-125 brightness-75"
                    loading="lazy"
                    decoding="async"
                />
                <div className="absolute inset-0 bg-[#0A0A0A]/50" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/20 to-[#0A0A0A]" />

                <ul className="absolute inset-0 z-20 hidden md:block list-none p-0 m-0">
                    {CAPABILITIES.map((label, i) => {
                        const shown = reduceMotion || i < revealCount;
                        const pos = POSITIONS[i];
                        return (
                            <li
                                key={label}
                                className={`absolute w-max max-w-[240px] transition-all duration-700 ease-out ${
                                    shown ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
                                }`}
                                style={{
                                    top: pos.top,
                                    left: pos.left ?? 'auto',
                                    right: pos.right ?? 'auto',
                                }}
                            >
                                <span className="flex items-center gap-2 min-h-[44px] px-3 py-2 bg-black/60 border border-white/30 text-white text-xs font-ui uppercase tracking-[0.12em]">
                                    <span className="w-1.5 h-1.5 bg-amber-500 flex-shrink-0" />
                                    {label}
                                </span>
                            </li>
                        );
                    })}
                </ul>

                <div className="relative z-10 flex justify-center py-16 md:absolute md:inset-0 md:py-0 md:items-center">
                    <div className="relative w-52 h-52 md:w-64 md:h-64 select-none">
                        <motion.div
                            className="allow-round absolute inset-0 bg-amber-500 blur-3xl"
                            style={{ opacity: lightOpacity }}
                        />
                        <div className="absolute inset-0 pointer-events-none">
                            {ticks.map((_, i) => {
                                const angle = (i / TOTAL_TICKS) * (MAX_DEG - MIN_DEG) + MIN_DEG;
                                return (
                                    <div
                                        key={angle}
                                        className="absolute top-0 left-1/2 w-1 h-full -translate-x-1/2"
                                        style={{ transform: `translateX(-50%) rotate(${angle}deg)` }}
                                    >
                                        <KnobTick currentRotation={smoothRotation} angle={angle} />
                                    </div>
                                );
                            })}
                        </div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-40 md:h-40">
                            <motion.div
                                ref={knobRef}
                                className={`allow-round relative w-full h-full z-20 ${
                                    reduceMotion ? '' : isDragging ? 'cursor-grabbing' : 'cursor-grab'
                                }`}
                                style={{ rotate: reduceMotion ? MID_DEG : smoothRotation, touchAction: 'none' }}
                                onPointerDown={handlePointerDown}
                                role="slider"
                                aria-label="Scroll or drag to reveal services already built"
                                aria-valuemin={0}
                                aria-valuemax={CAPABILITIES.length}
                                aria-valuenow={revealCount}
                                tabIndex={0}
                                onKeyDown={(event) => {
                                    if (reduceMotion) return;
                                    if (event.key === 'ArrowUp' || event.key === 'ArrowRight') {
                                        event.preventDefault();
                                        setRotation(rawRotation.get() + DEGREES_PER_TICK * 2);
                                    }
                                    if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') {
                                        event.preventDefault();
                                        setRotation(rawRotation.get() - DEGREES_PER_TICK * 2);
                                    }
                                }}
                            >
                                <div className="allow-round w-full h-full bg-neutral-900 border border-neutral-700 flex items-center justify-center relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.1)]">
                                    <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.1),transparent_50%),conic-gradient(from_0deg,transparent_0deg,#000_360deg)]" />
                                    <div className="allow-round relative w-20 h-20 md:w-24 md:h-24 bg-neutral-950 border border-neutral-700/60 flex items-center justify-center">
                                        <motion.div
                                            className="allow-round absolute top-3 w-1.5 h-5 bg-amber-500"
                                            style={{ boxShadow: indicatorShadow }}
                                        />
                                        <span className="font-ui text-[9px] text-zinc-400 tracking-[0.25em] mt-4">
                                            LEVEL
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
                            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[10px] text-amber-500 font-ui tracking-[0.25em] mb-2">
                                <RotateCw size={12} />
                                SCROLL OR DRAG
                            </span>
                            <KnobDisplay value={displayValue} />
                        </div>
                    </div>
                </div>

                <ul className="relative z-20 grid grid-cols-2 gap-2 list-none p-0 m-0 px-6 pb-10 md:hidden">
                    {CAPABILITIES.map((label) => (
                        <li key={label}>
                            <span className="flex items-center gap-2 min-h-[44px] px-3 py-2 bg-black/60 border border-white/30 text-white text-[10px] font-ui uppercase tracking-[0.12em]">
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
