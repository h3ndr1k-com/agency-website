/**
 * PrequelUI Animate - MIT - https://prequeluianimate.terravidhal.me
 * Adapted for CoreFix: sharp edges, amber accent, dark surfaces, multi/text support.
 */

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
    BarChart3,
    Check,
    ChevronLeft,
    ChevronRight,
    Send,
} from 'lucide-react';

function cn(...inputs) {
    return inputs.filter(Boolean).join(' ');
}

const subscribe = () => () => {};

function useHydratedReducedMotion() {
    const reduce = useReducedMotion() ?? false;
    const mounted = React.useSyncExternalStore(
        subscribe,
        () => true,
        () => false,
    );
    return mounted ? reduce : false;
}

const EASE = [0.22, 1, 0.36, 1];

function answerIsSet(question, answers) {
    if (!question) return false;
    const value = answers[question.id];
    if (question.type === 'multi') return Array.isArray(value) && value.length > 0;
    if (question.type === 'text') return typeof value === 'string' && value.trim().length > 0;
    return typeof value === 'string' && value.length > 0;
}

/**
 * Multi-step survey with directional transitions, progress, and keyboard radio cards.
 * CoreFix brand: dark surface, amber accent, sharp edges.
 */
export function PollSurvey({
    questions,
    title = 'Product survey',
    description = 'Four quick questions to shape the next release.',
    /** Seed answers when remounting (e.g. returning from a later step). */
    initialAnswers = {},
    onComplete,
    onBackFromStart,
    className,
    ...props
}) {
    const reduce = useHydratedReducedMotion();
    const [step, setStep] = React.useState(0);
    const [direction, setDirection] = React.useState(1);
    const [answers, setAnswers] = React.useState(() => ({ ...initialAnswers }));
    const [announcement, setAnnouncement] = React.useState('');
    const optionRefs = React.useRef(new Map());
    const focusPromptAfterStep = React.useRef(false);

    const question = questions[step];
    const selectedId = question && question.type !== 'multi' && question.type !== 'text'
        ? answers[question.id]
        : undefined;
    const answeredCount = questions.filter((entry) => answerIsSet(entry, answers)).length;
    const progress =
        questions.length === 0 ? 0 : Math.round((answeredCount / questions.length) * 100);

    const canAdvance = answerIsSet(question, answers);

    React.useEffect(() => {
        if (!focusPromptAfterStep.current || !question) return;
        focusPromptAfterStep.current = false;
        const id = `survey-prompt-${question.id}`;
        const focus = () => {
            const el = document.getElementById(id);
            if (el) el.focus({ preventScroll: false });
        };
        // Wait for AnimatePresence to mount the new prompt.
        const raf = requestAnimationFrame(() => {
            requestAnimationFrame(focus);
        });
        return () => cancelAnimationFrame(raf);
    }, [step, question]);

    const handleOptionKeyDown = (event, currentId, options) => {
        if (
            event.key !== 'ArrowLeft' &&
            event.key !== 'ArrowRight' &&
            event.key !== 'ArrowUp' &&
            event.key !== 'ArrowDown'
        ) {
            return;
        }
        event.preventDefault();
        const index = options.findIndex((option) => option.id === currentId);
        const offset = event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1;
        const next = options[(index + offset + options.length) % options.length];
        if (next && question) {
            setAnswers((current) => ({ ...current, [question.id]: next.id }));
            setAnnouncement(`${next.label} selected.`);
            optionRefs.current.get(next.id)?.focus();
        }
    };

    const goNext = () => {
        if (!question || !canAdvance) return;
        if (step >= questions.length - 1) {
            onComplete?.(answers);
            return;
        }
        setDirection(1);
        focusPromptAfterStep.current = true;
        setStep((current) => current + 1);
        setAnnouncement(`Question ${step + 2} of ${questions.length}.`);
    };

    const goBack = () => {
        if (step === 0) {
            onBackFromStart?.(answers);
            return;
        }
        setDirection(-1);
        focusPromptAfterStep.current = true;
        setStep((current) => current - 1);
        setAnnouncement(`Question ${step} of ${questions.length}.`);
    };

    const optionClass = (selected) =>
        cn(
            'flex min-h-[44px] items-start gap-3 border px-3 py-3 text-left transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500',
            selected
                ? 'border-amber-500/50 bg-amber-500/[0.06]'
                : 'border-white/20 bg-[#0A0A0A] hover:border-white/40',
        );

    return (
        <div
            data-slot="poll-survey"
            data-stage="questions"
            className={cn(
                'flex w-full max-w-2xl flex-col gap-4 border border-white/25 bg-[#111] p-4 text-white shadow-sm sm:p-6',
                className,
            )}
            {...props}
        >
            <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                    <span className="grid size-6 place-items-center bg-amber-500/15 text-amber-500">
                        <BarChart3 className="size-3.5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-semibold tracking-[-0.01em] text-white">{title}</h3>
                </div>
                <p className="text-sm leading-5 text-zinc-400">{description}</p>
            </div>

            {questions.length === 0 ? (
                <p className="border border-dashed border-white/20 px-4 py-10 text-center text-sm text-zinc-400">
                    No questions were provided.
                </p>
            ) : (
                <>
                    <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between text-xs text-zinc-400">
                            <span className="font-medium text-white">
                                {`Question ${step + 1} of ${questions.length}`}
                            </span>
                            <span className="tabular-nums">{progress}% complete</span>
                        </div>
                        <div
                            role="progressbar"
                            aria-label="Survey progress"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={progress}
                            className="h-1.5 overflow-hidden bg-white/10"
                        >
                            <motion.div
                                className="h-full bg-amber-500"
                                initial={reduce ? false : { width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={
                                    reduce
                                        ? { duration: 0 }
                                        : { type: 'spring', stiffness: 140, damping: 24 }
                                }
                            />
                        </div>
                    </div>

                    <AnimatePresence mode="wait" initial={false}>
                        {question ? (
                            <motion.div
                                key={question.id}
                                initial={reduce ? false : { opacity: 0, x: direction * 24 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={
                                    reduce
                                        ? { opacity: 0 }
                                        : { opacity: 0, x: direction * -24, transition: { duration: 0.18 } }
                                }
                                transition={{ duration: reduce ? 0 : 0.28, ease: EASE }}
                                className="flex flex-col gap-4 border border-white/20 bg-[#0A0A0A] p-4 sm:p-5"
                            >
                                <div className="flex flex-col gap-1">
                                    <p className="text-[10px] font-ui font-medium uppercase tracking-[0.18em] text-zinc-500">
                                        Question {step + 1}
                                    </p>
                                    <h4
                                        id={`survey-prompt-${question.id}`}
                                        tabIndex={-1}
                                        className="text-base font-semibold leading-6 text-amber-500 outline-none md:text-lg"
                                    >
                                        {question.prompt}
                                    </h4>
                                    {question.description ? (
                                        <p className="text-xs leading-5 text-zinc-400">{question.description}</p>
                                    ) : null}
                                </div>

                                {question.type === 'text' ? (
                                    <input
                                        className="min-h-[44px] w-full border border-white/30 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
                                        value={answers[question.id] || ''}
                                        onChange={(e) =>
                                            setAnswers((current) => ({
                                                ...current,
                                                [question.id]: e.target.value,
                                            }))
                                        }
                                        placeholder={question.placeholder || ''}
                                        aria-labelledby={`survey-prompt-${question.id}`}
                                    />
                                ) : question.type === 'multi' ? (
                                    <div
                                        role="group"
                                        aria-labelledby={`survey-prompt-${question.id}`}
                                        className="grid gap-2"
                                    >
                                        {(question.options || []).map((option) => {
                                            const selected = Array.isArray(answers[question.id])
                                                ? answers[question.id].includes(option.id)
                                                : false;
                                            return (
                                                <button
                                                    key={option.id}
                                                    type="button"
                                                    aria-pressed={selected}
                                                    onClick={() => {
                                                        setAnswers((current) => {
                                                            const prev = Array.isArray(current[question.id])
                                                                ? current[question.id]
                                                                : [];
                                                            const next = selected
                                                                ? prev.filter((id) => id !== option.id)
                                                                : [...prev, option.id];
                                                            return { ...current, [question.id]: next };
                                                        });
                                                        setAnnouncement(
                                                            selected
                                                                ? `${option.label} cleared.`
                                                                : `${option.label} selected.`,
                                                        );
                                                    }}
                                                    className={optionClass(selected)}
                                                >
                                                    <span
                                                        className={cn(
                                                            'mt-0.5 grid size-4 shrink-0 place-items-center border',
                                                            selected ? 'border-amber-500 bg-amber-500' : 'border-white/40',
                                                        )}
                                                        aria-hidden="true"
                                                    >
                                                        {selected ? (
                                                            <Check className="size-2.5 text-black" strokeWidth={4} />
                                                        ) : null}
                                                    </span>
                                                    <span className="flex min-w-0 flex-col gap-0.5">
                                                        <span className="text-sm font-medium text-zinc-100">
                                                            {option.label}
                                                        </span>
                                                        {option.description ? (
                                                            <span className="text-xs leading-5 text-zinc-400">
                                                                {option.description}
                                                            </span>
                                                        ) : null}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div
                                        role="radiogroup"
                                        aria-labelledby={`survey-prompt-${question.id}`}
                                        className="grid gap-2"
                                    >
                                        {(question.options || []).map((option, index) => {
                                            const selected = selectedId === option.id;
                                            const tabbable = selected || (!selectedId && index === 0);
                                            return (
                                                <button
                                                    key={option.id}
                                                    ref={(element) => {
                                                        if (element) optionRefs.current.set(option.id, element);
                                                        else optionRefs.current.delete(option.id);
                                                    }}
                                                    type="button"
                                                    role="radio"
                                                    aria-checked={selected}
                                                    tabIndex={tabbable ? 0 : -1}
                                                    onClick={() => {
                                                        setAnswers((current) => ({
                                                            ...current,
                                                            [question.id]: option.id,
                                                        }));
                                                        setAnnouncement(`${option.label} selected.`);
                                                    }}
                                                    onKeyDown={(event) =>
                                                        handleOptionKeyDown(event, option.id, question.options)
                                                    }
                                                    className={optionClass(selected)}
                                                >
                                                    <span
                                                        className={cn(
                                                            'mt-0.5 grid size-4 shrink-0 place-items-center border',
                                                            selected ? 'border-amber-500' : 'border-white/40',
                                                        )}
                                                        aria-hidden="true"
                                                    >
                                                        <AnimatePresence initial={false}>
                                                            {selected ? (
                                                                <motion.span
                                                                    key="check"
                                                                    initial={reduce ? false : { scale: 0, opacity: 0 }}
                                                                    animate={{ scale: 1, opacity: 1 }}
                                                                    exit={
                                                                        reduce
                                                                            ? { opacity: 0 }
                                                                            : { scale: 0, opacity: 0 }
                                                                    }
                                                                    transition={
                                                                        reduce
                                                                            ? { duration: 0 }
                                                                            : {
                                                                                  type: 'spring',
                                                                                  stiffness: 520,
                                                                                  damping: 24,
                                                                              }
                                                                    }
                                                                    className="grid size-3 place-items-center bg-amber-500 text-black"
                                                                >
                                                                    <Check
                                                                        className="size-2"
                                                                        strokeWidth={4}
                                                                        aria-hidden="true"
                                                                    />
                                                                </motion.span>
                                                            ) : null}
                                                        </AnimatePresence>
                                                    </span>
                                                    <span className="flex min-w-0 flex-col gap-0.5">
                                                        <span className="text-sm font-medium text-zinc-100">
                                                            {option.label}
                                                        </span>
                                                        {option.description ? (
                                                            <span className="text-xs leading-5 text-zinc-400">
                                                                {option.description}
                                                            </span>
                                                        ) : null}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}

                                <div className="flex items-center justify-between gap-2 border-t border-white/15 pt-3">
                                    <button
                                        type="button"
                                        onClick={goBack}
                                        disabled={step === 0 && !onBackFromStart}
                                        className="inline-flex min-h-[44px] items-center gap-1 px-2.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-zinc-400 transition-colors hover:text-white disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                                    >
                                        <ChevronLeft className="size-3.5" aria-hidden="true" />
                                        Back
                                    </button>
                                    <button
                                        type="button"
                                        onClick={goNext}
                                        disabled={!canAdvance}
                                        className="inline-flex min-h-[44px] items-center gap-1.5 bg-white px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-black transition-colors hover:bg-amber-500 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                                    >
                                        {step >= questions.length - 1 ? (
                                            <>
                                                <Send className="size-3.5" aria-hidden="true" />
                                                Continue
                                            </>
                                        ) : (
                                            <>
                                                Next
                                                <ChevronRight className="size-3.5" aria-hidden="true" />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </motion.div>
                        ) : null}
                    </AnimatePresence>
                </>
            )}

            <p className="sr-only" aria-live="polite">
                {announcement}
            </p>
        </div>
    );
}

export default PollSurvey;
