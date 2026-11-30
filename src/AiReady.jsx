import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell, { PageH2, Prose } from './PageShell.jsx';
import { BookingCta } from './shared.jsx';
import {
    AI_READY_AREAS,
    COMPANY_FIELDS,
    FIT_QUESTIONS,
    SCORED_QUESTIONS,
    buildResultPayload,
    companyComplete,
    contactComplete,
    emptyAnswers,
    evaluateFit,
    fitComplete,
    scoreAnswers,
    scoredComplete,
} from './aiReadyQuiz.js';

const STEPS = ['contact', 'fit', 'scored', 'company', 'results'];

const fieldClass =
    'w-full bg-[#0A0A0A] border border-white/30 px-4 py-3 text-white text-sm placeholder:text-zinc-500 focus:outline-none focus:border-amber-500';
const labelClass = 'block text-zinc-300 text-xs font-ui uppercase tracking-[0.18em] mb-2';
const optionClass =
    'flex items-start gap-3 border border-white/20 px-4 py-3 cursor-pointer hover:border-white/50 transition-colors';
const optionActive = 'border-amber-500 bg-amber-500/5';

function OptionList({ question, value, onChange }) {
    if (question.type === 'text') {
        return (
            <input
                className={fieldClass}
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                placeholder={question.placeholder || ''}
                autoComplete="organization-title"
            />
        );
    }

    if (question.type === 'multi') {
        const selected = Array.isArray(value) ? value : [];
        return (
            <div className="space-y-2">
                {question.options.map((opt) => {
                    const on = selected.includes(opt.value);
                    return (
                        <label key={opt.value} className={`${optionClass} ${on ? optionActive : ''}`}>
                            <input
                                type="checkbox"
                                className="mt-1 accent-amber-500"
                                checked={on}
                                onChange={() => {
                                    if (on) onChange(selected.filter((v) => v !== opt.value));
                                    else onChange([...selected, opt.value]);
                                }}
                            />
                            <span className="text-sm text-zinc-200">{opt.label}</span>
                        </label>
                    );
                })}
            </div>
        );
    }

    return (
        <div className="space-y-2">
            {question.options.map((opt) => {
                const on = value === opt.value;
                return (
                    <label key={opt.value} className={`${optionClass} ${on ? optionActive : ''}`}>
                        <input
                            type="radio"
                            name={question.id}
                            className="mt-1 accent-amber-500"
                            checked={on}
                            onChange={() => onChange(opt.value)}
                        />
                        <span className="text-sm text-zinc-200">{opt.label}</span>
                    </label>
                );
            })}
        </div>
    );
}

async function submitWebhook(payload) {
    try {
        const res = await fetch('/api/ai-ready-submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
        if (!res.ok) return { ok: false };
        return await res.json();
    } catch {
        return { ok: false };
    }
}

export default function AiReadyPage() {
    const [step, setStep] = useState('contact');
    const [answers, setAnswers] = useState(emptyAnswers);
    const [error, setError] = useState('');
    const [scores, setScores] = useState(null);
    const [fit, setFit] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const stepIndex = STEPS.indexOf(step);

    const setField = (id, value) => {
        setAnswers((prev) => ({ ...prev, [id]: value }));
        setError('');
    };

    const goNext = async () => {
        if (step === 'contact') {
            if (!contactComplete(answers)) {
                setError('Add your first name, last name, and a valid email to continue.');
                return;
            }
            setStep('fit');
            return;
        }
        if (step === 'fit') {
            if (!fitComplete(answers)) {
                setError('Answer each fit question, including industry, to continue.');
                return;
            }
            setStep('scored');
            return;
        }
        if (step === 'scored') {
            if (!scoredComplete(answers)) {
                setError('Answer every question on this step, including the multi-select ones.');
                return;
            }
            setStep('company');
            return;
        }
        if (step === 'company') {
            if (!companyComplete(answers)) {
                setError('Add your company name to see results.');
                return;
            }
            setSubmitting(true);
            const nextScores = scoreAnswers(answers);
            const nextFit = evaluateFit(answers);
            setScores(nextScores);
            setFit(nextFit);
            const payload = buildResultPayload(answers, nextScores, nextFit);
            await submitWebhook(payload);
            setSubmitting(false);
            setStep('results');
        }
    };

    const progressLabel = useMemo(() => {
        if (step === 'results') return 'Results';
        return `Step ${stepIndex + 1} of ${STEPS.length - 1}`;
    }, [step, stepIndex]);

    return (
        <PageShell path="/ai-ready" label="AI readiness" showCta={false} narrow>
            <Prose>
                <p>
                    A short questionnaire about how your business runs today. Same answers always produce the same
                    scores. This is this questionnaire, not an industry index.
                </p>
            </Prose>

            <p className="mt-8 text-[10px] font-ui uppercase tracking-[0.25em] text-zinc-500">{progressLabel}</p>

            {step === 'contact' && (
                <section className="mt-6 space-y-6 max-w-xl">
                    <PageH2>Your details</PageH2>
                    <div>
                        <label className={labelClass} htmlFor="firstName">
                            First name
                        </label>
                        <input
                            id="firstName"
                            className={fieldClass}
                            value={answers.firstName}
                            onChange={(e) => setField('firstName', e.target.value)}
                            autoComplete="given-name"
                        />
                    </div>
                    <div>
                        <label className={labelClass} htmlFor="lastName">
                            Last name
                        </label>
                        <input
                            id="lastName"
                            className={fieldClass}
                            value={answers.lastName}
                            onChange={(e) => setField('lastName', e.target.value)}
                            autoComplete="family-name"
                        />
                    </div>
                    <div>
                        <label className={labelClass} htmlFor="email">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            className={fieldClass}
                            value={answers.email}
                            onChange={(e) => setField('email', e.target.value)}
                            autoComplete="email"
                        />
                        <p className="mt-2 text-zinc-500 text-xs leading-relaxed">
                            I use your answers to score this questionnaire and, if you want, to follow up about the free
                            interview. I do not sell your details.
                        </p>
                    </div>
                </section>
            )}

            {step === 'fit' && (
                <section className="mt-6 space-y-8 max-w-xl">
                    <PageH2>About the business</PageH2>
                    <p className="text-zinc-500 text-sm">
                        These answers shape fit for the audit. They are not part of the numeric score.
                    </p>
                    {FIT_QUESTIONS.map((q) => (
                        <div key={q.id}>
                            <p className={`${labelClass} normal-case tracking-normal text-sm text-zinc-200 mb-3`}>
                                {q.prompt}
                            </p>
                            <OptionList question={q} value={answers[q.id]} onChange={(v) => setField(q.id, v)} />
                        </div>
                    ))}
                </section>
            )}

            {step === 'scored' && (
                <section className="mt-6 space-y-8 max-w-xl">
                    <PageH2>How work runs today</PageH2>
                    {SCORED_QUESTIONS.map((q) => (
                        <div key={q.id}>
                            <p className={`${labelClass} normal-case tracking-normal text-sm text-zinc-200 mb-3`}>
                                {q.prompt}
                            </p>
                            <OptionList question={q} value={answers[q.id]} onChange={(v) => setField(q.id, v)} />
                        </div>
                    ))}
                </section>
            )}

            {step === 'company' && (
                <section className="mt-6 space-y-6 max-w-xl">
                    <PageH2>Company</PageH2>
                    {COMPANY_FIELDS.map((field) => (
                        <div key={field.id}>
                            <label className={labelClass} htmlFor={field.id}>
                                {field.label}
                                {!field.required ? ' (optional)' : ''}
                            </label>
                            <input
                                id={field.id}
                                className={fieldClass}
                                value={answers[field.id] || ''}
                                onChange={(e) => setField(field.id, e.target.value)}
                                placeholder={field.placeholder || ''}
                                autoComplete={field.id === 'company' ? 'organization' : 'url'}
                            />
                        </div>
                    ))}
                </section>
            )}

            {step === 'results' && scores && fit && (
                <section className="mt-6 space-y-10 max-w-2xl">
                    <div>
                        <PageH2>Your results</PageH2>
                        <p className="text-zinc-400 text-sm mb-6">
                            Overall score for this questionnaire:{' '}
                            <span className="text-white font-semibold">{scores.overall}</span> out of 100. Same answers
                            always produce the same numbers. This is not an industry ranking.
                        </p>
                        <div className="space-y-3 border border-white/20 divide-y divide-white/15">
                            {AI_READY_AREAS.map((area) => (
                                <div
                                    key={area.id}
                                    className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                                >
                                    <span className="text-zinc-200">{area.label}</span>
                                    <span className="font-mono text-amber-500">{scores.areas[area.id]}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {scores.highlights.length > 0 && (
                        <div>
                            <h3 className="text-white font-semibold text-base mb-3">From your answers</h3>
                            <ul className="space-y-2 text-zinc-300 text-sm">
                                {scores.highlights.map((line) => (
                                    <li key={line} className="border-l-2 border-amber-500/70 pl-3">
                                        {line}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <p className="text-zinc-300 text-sm leading-relaxed">{scores.suggestion}</p>

                    {fit.auditFit ? (
                        <div className="p-6 md:p-8 bg-[#111] border border-white/40 space-y-5">
                            <p className="text-zinc-200 text-sm md:text-base leading-relaxed">
                                Based on what you shared, a paid audit conversation is a reasonable next step. Start with
                                the free interview.
                            </p>
                            <BookingCta className="whitespace-normal text-center max-w-xs" />
                        </div>
                    ) : (
                        <div className="p-6 md:p-8 bg-[#111] border border-white/25 space-y-4">
                            <p className="text-zinc-200 text-sm md:text-base leading-relaxed">
                                You still get every score above. The paid audit is built for companies above 500k a year,
                                with a team, where you can decide on tools and spend. If that is not you yet, keep the
                                scores and use them as a checklist. You can still{' '}
                                <Link to="/services" className="text-amber-500 hover:text-white">
                                    read how I work
                                </Link>
                                .
                            </p>
                        </div>
                    )}
                </section>
            )}

            {error && <p className="mt-6 text-amber-500 text-sm">{error}</p>}

            {step !== 'results' && (
                <div className="mt-10 flex flex-wrap gap-4 items-center">
                    {stepIndex > 0 && (
                        <button
                            type="button"
                            className="text-zinc-400 text-xs font-ui uppercase tracking-[0.18em] hover:text-white"
                            onClick={() => {
                                setError('');
                                setStep(STEPS[stepIndex - 1]);
                            }}
                        >
                            Back
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={goNext}
                        disabled={submitting}
                        className="relative inline-flex items-center gap-3 px-7 py-4 font-bold text-[11px] font-ui uppercase tracking-[0.2em] bg-white text-black hover:bg-amber-500 transition-all disabled:opacity-60"
                    >
                        {step === 'company' ? (submitting ? 'Scoring…' : 'See results') : 'Continue'}
                    </button>
                </div>
            )}
        </PageShell>
    );
}
