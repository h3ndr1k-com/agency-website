/**
 * Fixed-rule AI-ready questionnaire. Same answers always produce the same scores.
 * Fit fields are captured and flagged; they are not part of area scores.
 */

export const AI_READY_AREAS = [
    { id: 'profile', label: 'Business profile' },
    { id: 'systems', label: 'Current systems and technology' },
    { id: 'time', label: 'Time and productivity' },
    { id: 'sales', label: 'Revenue growth and sales process' },
    { id: 'cx', label: 'Customer experience and delivery' },
    { id: 'visibility', label: 'Visibility and decision making' },
    { id: 'ai', label: 'AI and automation maturity' },
];

/** Revenue bands. Values at or above 500k pass the revenue fit screen. No currency label. */
export const REVENUE_OPTIONS = [
    { value: 'under_250k', label: 'Under 250k a year', under500k: true },
    { value: '250k_500k', label: '250k to under 500k a year', under500k: true },
    { value: '500k_1m', label: '500k to under 1M a year', under500k: false },
    { value: '1m_5m', label: '1M to under 5M a year', under500k: false },
    { value: '5m_plus', label: '5M or more a year', under500k: false },
    { value: 'prefer_not', label: 'Prefer not to say', under500k: true },
];

export const DECISION_OPTIONS = [
    { value: 'decides', label: 'Yes. I decide or co-decide on tools and spend.', decisionMaker: true },
    { value: 'influences', label: 'I influence the choice, but someone else decides.', decisionMaker: false },
    { value: 'not_involved', label: 'No. I am not involved in those decisions.', decisionMaker: false },
];

export const TEAM_OPTIONS = [
    { value: 'solo', label: 'Just me', solo: true },
    { value: '2_5', label: '2 to 5 people', solo: false },
    { value: '6_20', label: '6 to 20 people', solo: false },
    { value: '21_50', label: '21 to 50 people', solo: false },
    { value: '51_plus', label: '51 or more', solo: false },
];

/** Fit questions (not scored). */
export const FIT_QUESTIONS = [
    {
        id: 'decision',
        prompt: 'Are you a decision maker for tools and spend in your company?',
        type: 'single',
        options: DECISION_OPTIONS,
    },
    {
        id: 'revenue',
        prompt: 'Roughly what is your company annual revenue?',
        type: 'single',
        options: REVENUE_OPTIONS,
    },
    {
        id: 'team',
        prompt: 'How many employees or contractors work with you?',
        type: 'single',
        options: TEAM_OPTIONS,
    },
    {
        id: 'industry',
        prompt: 'What industry are you in?',
        type: 'text',
        placeholder: 'e.g. professional services, ecommerce, manufacturing',
    },
];

/**
 * Scored questions. Each option has points 0-100.
 * Multi-select questions use option points averaged across selected items
 * (empty selection scores 0).
 */
export const SCORED_QUESTIONS = [
    {
        id: 'crm',
        area: 'systems',
        alsoAreas: ['profile'],
        prompt: 'Do you currently use a CRM?',
        type: 'single',
        options: [
            { value: 'works', label: 'Yes, and it works well', points: 90 },
            { value: 'clunky', label: 'Yes, but it feels clunky and out of date', points: 45 },
            { value: 'none', label: 'No CRM', points: 10 },
        ],
    },
    {
        id: 'tools',
        area: 'systems',
        alsoAreas: ['profile'],
        prompt: 'Roughly how many different tools or subscriptions do you use (paid and free)?',
        type: 'single',
        options: [
            { value: '1_5', label: '1 to 5', points: 80 },
            { value: '6_10', label: '6 to 10', points: 65 },
            { value: '11_20', label: '11 to 20', points: 40 },
            { value: '21_plus', label: '21 or more', points: 20 },
            { value: 'unsure', label: 'I am not sure', points: 35 },
        ],
    },
    {
        id: 'stack_clarity',
        area: 'systems',
        prompt: 'Does your tech stack give you clarity, or does it add complexity?',
        type: 'single',
        options: [
            { value: 'clarity', label: 'Mostly clarity', points: 85 },
            { value: 'mixed', label: 'A mix of both', points: 50 },
            { value: 'complexity', label: 'Mostly complexity', points: 20 },
        ],
    },
    {
        id: 'repetitive_hours',
        area: 'time',
        prompt: 'How many hours per week do you and your team spend on repetitive tasks?',
        type: 'single',
        options: [
            { value: 'under_5', label: 'Under 5 hours', points: 85 },
            { value: '5_10', label: '5 to 10 hours', points: 65 },
            { value: '11_20', label: '11 to 20 hours', points: 40 },
            { value: '21_plus', label: '21 or more hours', points: 15 },
        ],
    },
    {
        id: 'time_tasks',
        area: 'time',
        prompt: 'Which tasks take up most of your time? (tick all that apply)',
        type: 'multi',
        options: [
            { value: 'admin', label: 'Admin and inbox', points: 35 },
            { value: 'followup', label: 'Client follow-up', points: 40 },
            { value: 'content', label: 'Content and social', points: 45 },
            { value: 'scheduling', label: 'Scheduling and calendar', points: 40 },
            { value: 'reporting', label: 'Reporting and data entry', points: 30 },
            { value: 'support', label: 'Customer support', points: 35 },
            { value: 'sales', label: 'Sales outreach', points: 40 },
            { value: 'other_manual', label: 'Other manual work', points: 35 },
        ],
    },
    {
        id: 'lead_system',
        area: 'sales',
        alsoAreas: ['profile'],
        prompt: 'Do you have a consistent system for generating leads?',
        type: 'single',
        options: [
            { value: 'yes', label: 'Yes, a consistent system', points: 85 },
            { value: 'partial', label: 'Some pieces, not consistent', points: 45 },
            { value: 'no', label: 'No real system', points: 15 },
        ],
    },
    {
        id: 'speed_to_lead',
        area: 'sales',
        prompt: 'How often do leads get a response within one minute of becoming a lead?',
        type: 'single',
        options: [
            { value: 'usually', label: 'Usually', points: 90 },
            { value: 'sometimes', label: 'Sometimes', points: 50 },
            { value: 'rarely', label: 'Rarely', points: 20 },
            { value: 'never', label: 'Never, or I do not know', points: 10 },
        ],
    },
    {
        id: 'pipeline',
        area: 'sales',
        prompt: 'How well do you track leads and opportunities through the pipeline?',
        type: 'single',
        options: [
            { value: 'well', label: 'Well. Stages are clear and up to date', points: 90 },
            { value: 'partial', label: 'Partially. Some deals fall through the cracks', points: 45 },
            { value: 'poor', label: 'Poorly. Mostly in my head or inbox', points: 15 },
        ],
    },
    {
        id: 'sales_challenges',
        area: 'sales',
        prompt: 'Biggest sales challenges right now (tick all that apply)',
        type: 'multi',
        options: [
            { value: 'not_enough_leads', label: 'Not enough leads', points: 35 },
            { value: 'slow_followup', label: 'Slow follow-up', points: 30 },
            { value: 'no_pipeline', label: 'No clear pipeline', points: 25 },
            { value: 'inconsistent_close', label: 'Inconsistent closing', points: 35 },
            { value: 'unclear_offer', label: 'Unclear offer or pricing', points: 40 },
            { value: 'capacity', label: 'Not enough capacity to sell and deliver', points: 40 },
        ],
    },
    {
        id: 'support',
        area: 'cx',
        prompt: 'How do customers currently get support?',
        type: 'single',
        options: [
            { value: 'dedicated', label: 'Dedicated team or person', points: 85 },
            { value: 'shared', label: 'Shared inbox or chat', points: 50 },
            { value: 'none', label: 'No structured system', points: 15 },
        ],
    },
    {
        id: 'satisfaction',
        area: 'cx',
        prompt: 'How do you measure customer satisfaction and retention?',
        type: 'single',
        options: [
            { value: 'regular', label: 'Regular metrics or reviews', points: 85 },
            { value: 'occasional', label: 'Occasional check-ins', points: 50 },
            { value: 'none', label: 'We do not measure it in a structured way', points: 15 },
        ],
    },
    {
        id: 'dashboard',
        area: 'visibility',
        alsoAreas: ['profile'],
        prompt: 'Do you have a central dashboard of key business data in real time?',
        type: 'single',
        options: [
            { value: 'yes', label: 'Yes', points: 90 },
            { value: 'partial', label: 'Partial, or not real time', points: 45 },
            { value: 'no', label: 'No', points: 10 },
        ],
    },
    {
        id: 'decisions',
        area: 'visibility',
        prompt: 'How are business decisions made?',
        type: 'single',
        options: [
            { value: 'live', label: 'Live data', points: 90 },
            { value: 'reports', label: 'Occasional incomplete reports', points: 45 },
            { value: 'gut', label: 'Mostly gut and experience', points: 20 },
        ],
    },
    {
        id: 'ai_before',
        area: 'ai',
        prompt: 'Have you implemented AI or automation before?',
        type: 'single',
        options: [
            { value: 'yes_working', label: 'Yes, and something is still in use', points: 85 },
            { value: 'tried', label: 'Tried once or twice, nothing stuck', points: 45 },
            { value: 'no', label: 'Not yet', points: 25 },
        ],
    },
    {
        id: 'ai_plan',
        area: 'ai',
        prompt: 'Do you have a clear plan for how you use AI and automation?',
        type: 'single',
        options: [
            { value: 'clear', label: 'Yes, a clear plan', points: 90 },
            { value: 'ideas', label: 'Ideas, but no plan', points: 45 },
            { value: 'none', label: 'No plan yet', points: 20 },
        ],
    },
    {
        id: 'interest',
        area: null,
        leadFlagOnly: true,
        prompt: 'Where are you with interest in starting?',
        type: 'single',
        options: [
            { value: 'curious', label: 'Curious but unsure' },
            { value: 'ready', label: 'Ready to start now' },
        ],
    },
];

export const COMPANY_FIELDS = [
    { id: 'company', label: 'Company name', type: 'text', required: true },
    { id: 'website', label: 'Website', type: 'text', required: false, placeholder: 'https://' },
];

function optionPoints(question, value) {
    const opt = question.options.find((o) => o.value === value);
    return opt && typeof opt.points === 'number' ? opt.points : null;
}

function scoreQuestion(question, answers) {
    if (question.leadFlagOnly || !question.area) return null;
    const raw = answers[question.id];
    if (question.type === 'multi') {
        const selected = Array.isArray(raw) ? raw : [];
        if (selected.length === 0) return 0;
        const pts = selected
            .map((v) => optionPoints(question, v))
            .filter((n) => n !== null);
        if (pts.length === 0) return 0;
        return Math.round(pts.reduce((a, b) => a + b, 0) / pts.length);
    }
    const pts = optionPoints(question, raw);
    return pts === null ? 0 : pts;
}

function areasForQuestion(question) {
    if (!question.area) return [];
    const list = [question.area, ...(question.alsoAreas || [])];
    return [...new Set(list)];
}

/** @returns {{ overall: number, areas: Record<string, number>, highlights: string[], band: string, suggestion: string }} */
export function scoreAnswers(answers) {
    const buckets = Object.fromEntries(AI_READY_AREAS.map((a) => [a.id, []]));

    for (const q of SCORED_QUESTIONS) {
        const s = scoreQuestion(q, answers);
        if (s === null) continue;
        for (const areaId of areasForQuestion(q)) {
            if (buckets[areaId]) buckets[areaId].push(s);
        }
    }

    const areas = {};
    for (const area of AI_READY_AREAS) {
        const list = buckets[area.id];
        areas[area.id] =
            list.length === 0 ? 0 : Math.round(list.reduce((a, b) => a + b, 0) / list.length);
    }

    const values = AI_READY_AREAS.map((a) => areas[a.id]);
    const overall = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
    const highlights = buildHighlights(answers);
    const { band, suggestion } = bandCopy(overall);

    return { overall, areas, highlights, band, suggestion };
}

function labelFor(questionId, value) {
    const q = [...FIT_QUESTIONS, ...SCORED_QUESTIONS].find((item) => item.id === questionId);
    if (!q || !q.options) return value;
    const opt = q.options.find((o) => o.value === value);
    return opt ? opt.label : value;
}

export function buildHighlights(answers) {
    const lines = [];
    if (answers.crm === 'none') lines.push('You said you do not have a CRM.');
    if (answers.crm === 'clunky') lines.push('Your CRM feels clunky and out of date.');
    if (answers.dashboard === 'no') lines.push('You do not have a central dashboard of key data.');
    if (answers.speed_to_lead === 'rarely' || answers.speed_to_lead === 'never') {
        lines.push('Leads rarely get a response within one minute.');
    }
    if (answers.lead_system === 'no') lines.push('You do not have a consistent lead system.');
    if (answers.support === 'none') lines.push('Customer support has no structured system.');
    if (answers.pipeline === 'poor') lines.push('Pipeline tracking is mostly in your head or inbox.');
    if (answers.ai_plan === 'none') lines.push('There is no clear plan yet for AI and automation.');
    if (answers.repetitive_hours === '21_plus') {
        lines.push('You and your team spend 21 or more hours a week on repetitive tasks.');
    }
    return lines.slice(0, 3);
}

export function bandCopy(overall) {
    if (overall < 40) {
        return {
            band: 'early',
            suggestion:
                'What this suggests: the basics are still manual or scattered. The useful next step is usually one clear system, not a pile of new tools.',
        };
    }
    if (overall < 70) {
        return {
            band: 'mixed',
            suggestion:
                'What this suggests: some pieces work, and some gaps are costing time. A focused audit can name the highest-leverage fix first.',
        };
    }
    return {
        band: 'strong',
        suggestion:
            'What this suggests: you already have more structure than most. AI and automation can go deeper on speed, follow-up, and visibility rather than starting from zero.',
    };
}

/** Fit flags. Solo above 500k is a stored flag, not a hard screen. */
export function evaluateFit(answers) {
    const decision = DECISION_OPTIONS.find((o) => o.value === answers.decision);
    const revenue = REVENUE_OPTIONS.find((o) => o.value === answers.revenue);
    const team = TEAM_OPTIONS.find((o) => o.value === answers.team);

    const isDecisionMaker = Boolean(decision?.decisionMaker);
    const under500k = revenue ? revenue.under500k : true;
    const isSolo = Boolean(team?.solo);
    const auditFit = isDecisionMaker && !under500k;

    return {
        isDecisionMaker,
        under500k,
        isSolo,
        auditFit,
        interest: answers.interest || null,
        revenueLabel: revenue ? revenue.label : null,
        teamLabel: team ? team.label : null,
        decisionLabel: decision ? decision.label : null,
    };
}

export function emptyAnswers() {
    const answers = {
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        website: '',
        industry: '',
    };
    for (const q of [...FIT_QUESTIONS, ...SCORED_QUESTIONS]) {
        if (q.type === 'multi') answers[q.id] = [];
        else if (q.type === 'text') answers[q.id] = answers[q.id] || '';
        else answers[q.id] = '';
    }
    return answers;
}

export function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

export function contactComplete(answers) {
    return (
        String(answers.firstName || '').trim().length > 0 &&
        String(answers.lastName || '').trim().length > 0 &&
        validateEmail(answers.email)
    );
}

export function fitComplete(answers) {
    return Boolean(answers.decision && answers.revenue && answers.team && String(answers.industry || '').trim());
}

export function scoredComplete(answers) {
    return SCORED_QUESTIONS.every((q) => {
        if (q.type === 'multi') return Array.isArray(answers[q.id]) && answers[q.id].length > 0;
        return Boolean(answers[q.id]);
    });
}

export function companyComplete(answers) {
    return String(answers.company || '').trim().length > 0;
}

/** Payload for optional webhook. No secrets. */
export function buildResultPayload(answers, scores, fit) {
    return {
        source: 'corefix-ai-ready',
        submittedAt: new Date().toISOString(),
        contact: {
            firstName: String(answers.firstName || '').trim(),
            lastName: String(answers.lastName || '').trim(),
            email: String(answers.email || '').trim().toLowerCase(),
            company: String(answers.company || '').trim(),
            website: String(answers.website || '').trim(),
            industry: String(answers.industry || '').trim(),
        },
        answers: { ...answers },
        scores: {
            overall: scores.overall,
            areas: scores.areas,
            band: scores.band,
            highlights: scores.highlights,
        },
        fit: {
            auditFit: fit.auditFit,
            isDecisionMaker: fit.isDecisionMaker,
            under500k: fit.under500k,
            isSolo: fit.isSolo,
            interest: fit.interest,
        },
        labels: {
            decision: labelFor('decision', answers.decision),
            revenue: labelFor('revenue', answers.revenue),
            team: labelFor('team', answers.team),
            interest: labelFor('interest', answers.interest),
        },
    };
}
