import { useMemo, useState } from 'react';
import PageShell, { PageH2, Prose } from './PageShell.jsx';
import { BookingCta } from './shared.jsx';
import { PollSurvey } from './components/ui/poll-survey.jsx';
import { AI_READY_REVIEW_CTA_LABEL } from './seo.js';
import {
    COMPANY_FIELDS,
    FIT_QUESTIONS,
    SCORED_QUESTIONS,
    buildResultPayload,
    companyComplete,
    contactComplete,
    emptyAnswers,
    evaluateFit,
    scoreAnswers,
    validateEmail,
} from './aiReadyQuiz.js';

const STEPS = ['contact', 'survey', 'company', 'done'];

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
        optional: Boolean(q.optional),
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
        if (!res.ok) return { ok: false, forwarded: false };
        const data = await res.json();
        return {
            ok: Boolean(data && data.ok),
            forwarded: Boolean(data && data.forwarded),
        };
    } catch {
        return { ok: false, forwarded: false };
    }
}

export default function AiReadyPage() {
    const [step, setStep] = useState('contact');
    const [answers, setAnswers] = useState(emptyAnswers);
    const [error, setError] = useState('');
    const [surveyEpoch, setSurveyEpoch] = useState(0);
    const [submitting, setSubmitting] = useState(false);
    /** 'success' when API ok + forwarded; 'error' otherwise. */
    const [submitOutcome, setSubmitOutcome] = useState(null);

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

    const goNextFromCompany = async () => {
        if (submitting) return;
        if (!validateEmail(answers.email)) {
            setError('Add a valid email so we can send your AI readiness report.');
            return;
        }
        if (!companyComplete(answers)) {
            setError('Add your company name to submit.');
            return;
        }
        const nextScores = scoreAnswers(answers);
        const nextFit = evaluateFit(answers);
        setError('');
        setSubmitting(true);
        const result = await submitWebhook(buildResultPayload(answers, nextScores, nextFit));
        setSubmitting(false);
        if (result.ok && result.forwarded === true) {
            setSubmitOutcome('success');
        } else {
            setSubmitOutcome('error');
        }
        setStep('done');
    };

    const trySubmitAgain = () => {
        setSubmitOutcome(null);
        setError('');
        setStep('company');
    };

    const progressLabel = useMemo(() => {
        if (step === 'done') return submitOutcome === 'success' ? 'Submitted' : 'Submit';
        if (step === 'survey') return 'Questionnaire';
        return `Step ${stepIndex + 1} of ${STEPS.length - 1}`;
    }, [step, stepIndex, submitOutcome]);

    return (
        <PageShell path="/ai-ready" label="AI readiness" showCta={false} narrow>
            <Prose>
                <p>
                    A short scorecard about how quoting, orders, and the floor run today, for owners and leadership
                    teams of established manufacturers. You will be emailed a scored report. This is this scorecard, not
                    an industry index.
                </p>
            </Prose>

            <p className="mt-8 text-[10px] font-ui uppercase tracking-[0.25em] text-zinc-500">{progressLabel}</p>

            {step === 'contact' && (
                <section className="mt-6 max-w-2xl border border-amber-500 bg-[#111] p-4 sm:p-6 space-y-6">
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
                            required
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
                            required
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
                            required
                            aria-required="true"
                        />
                        <p className="mt-2 text-zinc-500 text-xs leading-relaxed">
                            Your answers are used to score this scorecard and email your report. Your details are not
                            sold.
                        </p>
                    </div>
                    {error && <p className="text-amber-500 text-sm">{error}</p>}
                    <button
                        type="button"
                        onClick={goNextFromContact}
                        className="relative inline-flex items-center gap-3 px-7 py-4 font-bold text-[11px] font-ui uppercase tracking-[0.2em] bg-amber-500 text-black hover:bg-zinc-300 transition-all"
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
                        title="Manufacturer AI readiness scorecard"
                        description="One question at a time. Fit questions first, then how the shop runs today."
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
                                required={Boolean(field.required)}
                                disabled={submitting}
                            />
                        </div>
                    ))}
                    {error && <p className="text-amber-500 text-sm">{error}</p>}
                    <div className="flex flex-wrap gap-4 items-center">
                        <button
                            type="button"
                            className="text-zinc-400 text-xs font-ui uppercase tracking-[0.18em] hover:text-white disabled:opacity-40"
                            disabled={submitting}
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
                            disabled={submitting}
                            aria-busy={submitting}
                            className="relative inline-flex items-center gap-3 px-7 py-4 font-bold text-[11px] font-ui uppercase tracking-[0.2em] bg-amber-500 text-black hover:bg-zinc-300 transition-all disabled:opacity-60 disabled:hover:bg-amber-500"
                        >
                            {submitting ? 'Submitting...' : 'Submit'}
                        </button>
                    </div>
                </section>
            )}

            {step === 'done' && submitOutcome === 'success' && (
                <section className="mt-6 max-w-2xl space-y-6">
                    <div className="border border-white/25 bg-[#111] p-6 sm:p-8 space-y-5">
                        <PageH2>Thanks</PageH2>
                        <p className="text-zinc-200 text-sm md:text-base leading-relaxed">
                            Thanks, your AI readiness report is on its way to your inbox.
                        </p>
                        <BookingCta
                            label={AI_READY_REVIEW_CTA_LABEL}
                            className="whitespace-normal text-center max-w-xs"
                        />
                    </div>
                </section>
            )}

            {step === 'done' && submitOutcome === 'error' && (
                <section className="mt-6 max-w-2xl space-y-6">
                    <div className="border border-white/25 bg-[#111] p-6 sm:p-8 space-y-5">
                        <PageH2>Could not send</PageH2>
                        <p className="text-zinc-200 text-sm md:text-base leading-relaxed">
                            Something went wrong sending your report. Please try again, or book your free AI readiness
                            review and we can go over it together.
                        </p>
                        <div className="flex flex-wrap gap-4 items-center">
                            <button
                                type="button"
                                onClick={trySubmitAgain}
                                className="relative inline-flex items-center gap-3 px-7 py-4 font-bold text-[11px] font-ui uppercase tracking-[0.2em] bg-amber-500 text-black hover:bg-zinc-300 transition-all"
                            >
                                Try again
                            </button>
                            <BookingCta
                                label={AI_READY_REVIEW_CTA_LABEL}
                                className="whitespace-normal text-center max-w-xs"
                            />
                        </div>
                    </div>
                </section>
            )}
        </PageShell>
    );
}
