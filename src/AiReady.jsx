import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import PageShell, { PageH2, Prose } from './PageShell.jsx';
import { BookingCta } from './shared.jsx';
import { PollSurvey } from './components/ui/poll-survey.jsx';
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
    scoreAnswers,
} from './aiReadyQuiz.js';

const STEPS = ['contact', 'survey', 'company', 'results'];

const fieldClass =
    'w-full bg-[#0A0A0A] border border-white/30 px-4 py-3 text-white text-sm placeholder:text-zinc-500 focus:outline-none focus:border-amber-500';
const labelClass = 'block text-zinc-300 text-xs font-ui uppercase tracking-[0.18em] mb-2';

/** Map quiz module questions into PollSurvey shape (id/label options). */
function toSurveyQuestions(list) {
    return list.map((q) => ({
        id: q.id,
        prompt: q.prompt,
        type: q.type || 'single',
        placeholder: q.placeholder,
        description: q.description,
        options: (q.options || []).map((opt) => ({
            id: opt.value,
            label: opt.label,
            description: opt.description,
        })),
    }));
}

const SURVEY_QUESTIONS = toSurveyQuestions([...FIT_QUESTIONS, ...SCORED_QUESTIONS]);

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

function AreaScoreBars({ scores }) {
    const reduce = useReducedMotion() ?? false;
    return (
        <div className="space-y-3 border border-white/20 divide-y divide-white/15">
            {AI_READY_AREAS.map((area, index) => {
                const value = scores.areas[area.id] ?? 0;
                return (
                    <div key={area.id} className="relative overflow-hidden px-4 py-3">
                        <motion.div
                            className="absolute inset-y-0 left-0 bg-amber-500/15"
                            initial={reduce ? false : { width: 0 }}
                            animate={{ width: `${value}%` }}
                            transition={{
                                duration: reduce ? 0 : 0.55,
                                delay: reduce ? 0 : index * 0.04,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            aria-hidden="true"
                        />
                        <div className="relative flex items-center justify-between gap-4 text-sm">
                            <span className="text-zinc-200">{area.label}</span>
                            <span className="font-mono text-amber-500 tabular-nums">{value}</span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default function AiReadyPage() {
    const [step, setStep] = useState('contact');
    const [answers, setAnswers] = useState(emptyAnswers);
    const [error, setError] = useState('');
    const [scores, setScores] = useState(null);
    const [fit, setFit] = useState(null);
    const [surveyEpoch, setSurveyEpoch] = useState(0);

    const stepIndex = STEPS.indexOf(step);

    const setField = (id, value) => {
        setAnswers((prev) => ({ ...prev, [id]: value }));
        setError('');
    };

    const surveySeedAnswers = useMemo(() => {
        const seed = {};
        for (const q of SURVEY_QUESTIONS) {
            if (answers[q.id] !== undefined && answers[q.id] !== '' && !(Array.isArray(answers[q.id]) && answers[q.id].length === 0)) {
                seed[q.id] = answers[q.id];
            }
        }
        return seed;
    }, [answers]);

    const goNextFromContact = () => {
        if (!contactComplete(answers)) {
            setError('Add your first name, last name, and a valid email to continue.');
            return;
        }
        setError('');
        setStep('survey');
    };

    const handleSurveyComplete = (surveyAnswers) => {
        setAnswers((prev) => ({ ...prev, ...surveyAnswers }));
        setError('');
        setStep('company');
    };

    const goNextFromCompany = () => {
        if (!companyComplete(answers)) {
            setError('Add your company name to see results.');
            return;
        }
        const nextScores = scoreAnswers(answers);
        const nextFit = evaluateFit(answers);
        setScores(nextScores);
        setFit(nextFit);
        setStep('results');
        void submitWebhook(buildResultPayload(answers, nextScores, nextFit));
    };

    const progressLabel = useMemo(() => {
        if (step === 'results') return 'Results';
        if (step === 'survey') return 'Questionnaire';
        return `Step ${stepIndex + 1} of ${STEPS.length - 1}`;
    }, [step, stepIndex]);

    return (
        <PageShell path="/ai-ready" label="AI readiness" showCta={false} narrow>
            <Prose>
                <p>
                    A short questionnaire about how your business runs today, for owners and leadership teams of
                    established firms. Same answers always produce the same scores. This is this questionnaire, not an
                    industry index.
                </p>
            </Prose>

            <p className="mt-8 text-[10px] font-ui uppercase tracking-[0.25em] text-zinc-500">{progressLabel}</p>

            {step === 'contact' && (
                <section className="mt-6 max-w-2xl border border-white/25 bg-[#111] p-4 sm:p-6 space-y-6">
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
                            I use your answers to score this questionnaire and, if you want, to follow up about a
                            discovery call. I do not sell your details.
                        </p>
                    </div>
                    {error && <p className="text-amber-500 text-sm">{error}</p>}
                    <button
                        type="button"
                        onClick={goNextFromContact}
                        className="relative inline-flex items-center gap-3 px-7 py-4 font-bold text-[11px] font-ui uppercase tracking-[0.2em] bg-white text-black hover:bg-amber-500 transition-all"
                    >
                        Start questionnaire
                    </button>
                </section>
            )}

            {step === 'survey' && (
                <div className="mt-6">
                    <PollSurvey
                        key={surveyEpoch}
                        questions={SURVEY_QUESTIONS}
                        title="AI readiness questionnaire"
                        description="One question at a time. Fit questions first, then how work runs today."
                        seed={29}
                        showGroupResults={false}
                        initialAnswers={surveySeedAnswers}
                        onComplete={handleSurveyComplete}
                        onBackFromStart={(partial) => {
                            setAnswers((prev) => ({ ...prev, ...partial }));
                            setStep('contact');
                        }}
                    />
                </div>
            )}

            {step === 'company' && (
                <section className="mt-6 max-w-2xl border border-white/25 bg-[#111] p-4 sm:p-6 space-y-6">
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
                    {error && <p className="text-amber-500 text-sm">{error}</p>}
                    <div className="flex flex-wrap gap-4 items-center">
                        <button
                            type="button"
                            className="text-zinc-400 text-xs font-ui uppercase tracking-[0.18em] hover:text-white"
                            onClick={() => {
                                setError('');
                                setSurveyEpoch((n) => n + 1);
                                setStep('survey');
                            }}
                        >
                            Back
                        </button>
                        <button
                            type="button"
                            onClick={goNextFromCompany}
                            className="relative inline-flex items-center gap-3 px-7 py-4 font-bold text-[11px] font-ui uppercase tracking-[0.2em] bg-white text-black hover:bg-amber-500 transition-all"
                        >
                            See results
                        </button>
                    </div>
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
                        <AreaScoreBars scores={scores} />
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
                                a discovery call.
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
        </PageShell>
    );
}
