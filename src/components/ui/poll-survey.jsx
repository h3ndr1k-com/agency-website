/**
 * PrequelUI Animate — MIT — https://prequeluianimate.terravidhal.me
 * Adapted for CoreFix: sharp edges, amber accent, dark surfaces, multi/text support.
 */

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
    BarChart3,
    Check,
    ChevronLeft,
    ChevronRight,
    RotateCcw,
    Send,
    Users,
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

function hashString(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
        hash ^= value.charCodeAt(index);
        hash = Math.imul(hash, 16777619);
    }
    return Math.abs(hash);
}

function computeShares(question, seed, selectedId) {
    if (!question.options?.length) return [];
    const weights = question.options.map((option) => {
        const base = 1 + (hashString(`${question.id}:${option.id}:${seed}`) % 60) / 10;
        return base + (option.id === selectedId ? 1.5 : 0);
    });
    const total = weights.reduce((sum, weight) => sum + weight, 0);
    const raw = weights.map((weight) => (total === 0 ? 0 : (weight / total) * 100));
    const floors = raw.map((value) => Math.floor(value));
    let remainder = 100 - floors.reduce((sum, value) => sum + value, 0);
    const order = raw
        .map((value, index) => ({ index, fraction: value - Math.floor(value) }))
        .sort((left, right) => right.fraction - left.fraction);
    const result = floors.slice();
    let cursor = 0;
    while (remainder > 0 && order.length > 0) {
        const entry = order[cursor % order.length];
        if (entry) result[entry.index] = (result[entry.index] ?? 0) + 1;
        remainder -= 1;
        cursor += 1;
    }
    return result;
}

function answerIsSet(question, answers) {
    if (!question) return false;
    const value = answers[question.id];
    if (question.type === 'multi') return Array.isArray(value) && value.length > 0;
    if (question.type === 'text') return typeof value === 'string' && value.trim().length > 0;
    return typeof value === 'string' && value.length > 0;
}

/**
 * Multi-step survey with directional transitions, progress, keyboard radio cards,
 * and optional group-results bars. CoreFix brand: dark surface, amber accent, sharp edges.
 */
export function PollSurvey({
    questions,
    title = 'Product survey',
    description = 'Four quick questions to shape the next release.',
    seed = 7,
    showGroupResults = true,
    /** Seed answers when remounting (e.g. returning from a later step). */
    initialAnswers = {},
    onComplete,
    onRestart,
    onBackFromStart,
    className,
    ...props
}) {
    const reduce = useHydratedReducedMotion();
    const [step, setStep] = React.useState(0);
    const [direction, setDirection] = React.useState(1);
    const [answers, setAnswers] = React.useState(() => ({ ...initialAnswers }));
    const [submitted, setSubmitted] = React.useState(false);
    const [announcement, setAnnouncement] = React.useState('');
    const optionRefs = React.useRef(new Map());

    const question = questions[step];
    const selectedId = question && question.type !== 'multi' && question.type !== 'text'
        ? answers[question.id]
        : undefined;
    const answeredCount = questions.filter((entry) => answerIsSet(entry, answers)).length;
    const progress =
        questions.length === 0
            ? 0
            : submitted
              ? 100
              : Math.round((answeredCount / questions.length) * 100);

    const participants = React.useMemo(
        () => 180 + (hashString(`poll:${seed}`) % 420),
        [seed],
    );

    const results = React.useMemo(
        () =>
            questions.map((entry) => ({
                question: entry,
                shares: computeShares(entry, seed, answers[entry.id]),
            })),
        [questions, seed, answers],
    );

    const canAdvance = answerIsSet(question, answers);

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
            if (showGroupResults) {
                setSubmitted(true);
                setAnnouncement('Answers submitted. Results are ready.');
            }
            return;
        }
        setDirection(1);
        setStep((current) => current + 1);
        setAnnouncement(`Question ${step + 2} of ${questions.length}.`);
    };

    const goBack = () => {
        if (step === 0) {
            onBackFromStart?.(answers);
            return;
        }
        setDirection(-1);
        setStep((current) => current - 1);
        setAnnouncement(`Question ${step} of ${questions.length}.`);
    };

    const restart = () => {
        setSubmitted(false);
        setStep(0);
        setDirection(1);
        setAnswers({});
        setAnnouncement('Survey restarted.');
        onRestart?.();
    };

    return (
        <div
            data-slot="poll-survey"
            data-stage={submitted ? 'results' : 'questions'}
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
                                {submitted
                                    ? 'Results'
                                    : `Question ${step + 1} of ${questions.length}`}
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
                        {submitted && showGroupResults ? (
                            <motion.div
                                key="results"
                                initial={reduce ? false : { opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                                transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                                className="flex flex-col gap-3"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-2 border border-white/20 bg-[#0A0A0A] p-4">
                                    <div className="flex flex-col gap-0.5">
                                        <h4 className="flex items-center gap-2 text-base font-semibold text-white">
                                            <BarChart3 className="size-4 text-amber-500" aria-hidden="true" />
                                            Thanks for taking part
                                        </h4>
                                        <p className="text-xs text-zinc-400">
                                            Here is how the group answered. Your own picks are marked.
                                        </p>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 border border-white/20 bg-[#111] px-2.5 py-1 text-xs font-medium text-zinc-400">
                                        <Users className="size-3.5" aria-hidden="true" />
                                        {participants} responses
                                    </span>
                                </div>

                                {results.map(({ question: entry, shares }) => (
                                    <div
                                        key={entry.id}
                                        className="border border-white/20 bg-[#0A0A0A] p-4"
                                    >
                                        <p className="text-sm font-medium text-white">{entry.prompt}</p>
                                        <div className="mt-3 flex flex-col gap-1.5">
                                            {(entry.options || []).map((option, index) => {
                                                const percent = shares[index] ?? 0;
                                                const chosen = answers[entry.id] === option.id;
                                                return (
                                                    <div
                                                        key={option.id}
                                                        className={cn(
                                                            'relative overflow-hidden border',
                                                            chosen ? 'border-amber-500/50' : 'border-white/15',
                                                        )}
                                                    >
                                                        <motion.div
                                                            className={cn(
                                                                'absolute inset-y-0 left-0',
                                                                chosen ? 'bg-amber-500/25' : 'bg-white/10',
                                                            )}
                                                            initial={reduce ? false : { width: 0 }}
                                                            animate={{ width: `${percent}%` }}
                                                            transition={{
                                                                duration: reduce ? 0 : 0.6,
                                                                delay: reduce ? 0 : index * 0.05,
                                                                ease: EASE,
                                                            }}
                                                            aria-hidden="true"
                                                        />
                                                        <div className="relative flex items-center justify-between gap-2 px-3 py-2">
                                                            <span className="flex min-w-0 items-center gap-1.5">
                                                                <span className="truncate text-xs font-medium text-zinc-200">
                                                                    {option.label}
                                                                </span>
                                                                {chosen ? (
                                                                    <span className="shrink-0 bg-amber-500/15 px-1.5 py-px text-[9px] font-semibold uppercase tracking-wide text-amber-500">
                                                                        Your answer
                                                                    </span>
                                                                ) : null}
                                                            </span>
                                                            <span className="shrink-0 text-xs font-semibold tabular-nums text-white">
                                                                {percent}%
                                                            </span>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}

                                <button
                                    type="button"
                                    onClick={restart}
                                    className="inline-flex items-center gap-1.5 self-start border border-white/25 bg-[#0A0A0A] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-amber-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                                >
                                    <RotateCcw className="size-3.5" aria-hidden="true" />
                                    Take the survey again
                                </button>
                            </motion.div>
                        ) : question ? (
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
                                        className="text-base font-semibold leading-6 text-amber-500 md:text-lg"
                                    >
                                        {question.prompt}
                                    </h4>
                                    {question.description ? (
                                        <p className="text-xs leading-5 text-zinc-400">{question.description}</p>
                                    ) : null}
                                </div>

                                {question.type === 'text' ? (
                                    <input
                                        className="w-full border border-white/30 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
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
                                                    className={cn(
                                                        'flex items-start gap-3 border px-3 py-2.5 text-left transition-colors',
                                                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500',
                                                        selected
                                                            ? 'border-amber-500/50 bg-amber-500/[0.06]'
                                                            : 'border-white/20 bg-[#0A0A0A] hover:border-white/40',
                                                    )}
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
                                                    className={cn(
                                                        'flex items-start gap-3 border px-3 py-2.5 text-left transition-colors',
                                                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500',
                                                        selected
                                                            ? 'border-amber-500/50 bg-amber-500/[0.06]'
                                                            : 'border-white/20 bg-[#0A0A0A] hover:border-white/40',
                                                    )}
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
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-zinc-400 transition-colors hover:text-white disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                                    >
                                        <ChevronLeft className="size-3.5" aria-hidden="true" />
                                        Back
                                    </button>
                                    <button
                                        type="button"
                                        onClick={goNext}
                                        disabled={!canAdvance}
                                        className="inline-flex items-center gap-1.5 bg-white px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-black transition-colors hover:bg-amber-500 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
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
