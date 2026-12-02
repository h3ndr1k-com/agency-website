/**
 * Fixed-rule Manufacturer AI Readiness Scorecard.
 * Same answers always produce the same scores.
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

export const INDUSTRY_OPTIONS = [
    { value: 'job_shop', label: 'Contract, custom, or job-shop work' },
    { value: 'fabrication', label: 'Fabrication or machining' },
    { value: 'product_line', label: 'We make our own product line' },
    { value: 'process', label: 'Process or batch production' },
    { value: 'mix', label: 'A mix of the above' },
    { value: 'other', label: 'Other manufacturing' },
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
        prompt: 'How many people work at the company, including the shop floor and the office?',
        type: 'single',
        options: TEAM_OPTIONS,
    },
    {
        id: 'industry',
        prompt: 'What kind of manufacturing is this?',
        type: 'single',
        options: INDUSTRY_OPTIONS,
    },
    {
        id: 'time_back',
        prompt: 'If the office got 10 hours a week back, what would you want that time spent on?',
        type: 'text',
        optional: true,
        description: 'Optional.',
        placeholder: 'e.g. faster quotes, fewer late jobs, less overtime',
    },
];

/**
 * Scored questions. Each option has points 0-100.
 * Multi-select questions use option points averaged across selected items
 * (empty selection scores 0).
 */
export const SCORED_QUESTIONS = [
    {
        id: 'order_systems',
        area: 'systems',
        alsoAreas: ['profile'],
        prompt: 'Where does a new order actually live once it is accepted?',
        type: 'single',
        options: [
            { value: 'one_system', label: 'In one main system the team uses day to day', points: 90 },
            {
                value: 'split',
                label: 'Split between a main system and spreadsheets, inboxes, or shared drives',
                points: 45,
            },
            { value: 'scattered', label: 'Mostly in email, spreadsheets, or paper', points: 15 },
        ],
    },
    {
        id: 'document_control',
        area: 'systems',
        prompt: 'How does the team find the current drawing, spec, or work instruction for a job?',
        type: 'single',
        options: [
            { value: 'controlled', label: 'There is one controlled place, and people use it', points: 85 },
            { value: 'mixed', label: 'Files are shared, but versions sometimes get mixed up', points: 45 },
            { value: 'hunt', label: 'People ask a colleague, or dig through folders and email', points: 15 },
        ],
    },
    {
        id: 'rekey_hours',
        area: 'time',
        prompt:
            'How many hours a week does the office spend re-typing the same order details between email, spreadsheets, and your main system?',
        type: 'single',
        options: [
            { value: 'under_5', label: 'Under 5 hours', points: 85 },
            { value: '5_10', label: '5 to 10 hours', points: 60 },
            { value: '11_20', label: '11 to 20 hours', points: 35 },
            { value: '21_plus', label: '21 or more hours', points: 15 },
        ],
    },
    {
        id: 'pain_tasks',
        area: 'time',
        prompt: 'Which of these eat the most time in a typical week? (tick all that apply)',
        type: 'multi',
        options: [
            { value: 'quoting', label: 'Building or checking quotes', points: 35 },
            { value: 'rekey', label: 'Re-entering orders from email or PDFs', points: 25 },
            { value: 'suppliers', label: 'Chasing suppliers for confirmations', points: 30 },
            { value: 'status', label: 'Answering "where is my order?" emails', points: 30 },
            { value: 'schedule', label: 'Updating the production schedule by hand', points: 30 },
            { value: 'drawings', label: 'Hunting for the latest drawing or spec', points: 25 },
            { value: 'reports', label: 'Building reports from spreadsheets', points: 30 },
            { value: 'other_manual', label: 'Other manual office work', points: 40 },
        ],
    },
    {
        id: 'quote_speed',
        area: 'sales',
        alsoAreas: ['profile'],
        prompt: 'How long does it usually take to get a quote back to a customer after the request comes in?',
        type: 'single',
        options: [
            {
                value: 'same_day',
                label: 'Most requests go out the same day, or in a set window the team always meets',
                points: 90,
            },
            { value: 'two_days', label: 'Usually within 2 business days', points: 65 },
            { value: '3_5_days', label: 'Usually 3 to 5 business days', points: 35 },
            {
                value: 'week_or_more',
                label: 'A week or more, or it depends on who is available',
                points: 15,
            },
        ],
    },
    {
        id: 'lost_quotes',
        area: 'sales',
        prompt: 'How often do quote requests go quiet, stall, or get lost before a price goes out?',
        type: 'single',
        options: [
            { value: 'rarely', label: 'Rarely. Almost every request gets a quote out', points: 90 },
            { value: 'sometimes', label: 'Sometimes. A few slip each month', points: 50 },
            { value: 'often', label: 'Often. Requests sit in inboxes or wait on one person', points: 20 },
            { value: 'unknown', label: 'We do not really know', points: 15 },
        ],
    },
    {
        id: 'spec_errors',
        area: 'cx',
        prompt:
            'How often does a job start, or get part-way through, with the wrong revision, a missing spec, or an unclear requirement?',
        type: 'single',
        options: [
            { value: 'rarely', label: 'Rarely. The pack is checked before the floor starts', points: 85 },
            { value: 'quarterly', label: 'A few times a quarter', points: 50 },
            { value: 'monthly', label: 'A few times a month', points: 25 },
            {
                value: 'often',
                label: 'Often enough that rework or scrap is a regular cost',
                points: 10,
            },
        ],
    },
    {
        id: 'status_updates',
        area: 'cx',
        prompt: 'When a customer asks where their order stands, how do you usually answer?',
        type: 'single',
        options: [
            { value: 'live', label: 'Someone can pull a live status in under a minute', points: 90 },
            {
                value: 'hunt',
                label: 'The team can answer, but it takes a hunt through email, the floor, or a spreadsheet',
                points: 45,
            },
            { value: 'wait', label: 'It often waits until the right person is free', points: 15 },
        ],
    },
    {
        id: 'scheduling',
        area: 'visibility',
        prompt: 'How is the production schedule kept up to date?',
        type: 'single',
        options: [
            { value: 'trusted', label: 'In one system the office and the floor both trust', points: 90 },
            {
                value: 'behind',
                label: 'In a spreadsheet or board that is usually close, but often a day or two behind',
                points: 50,
            },
            {
                value: 'in_head',
                label: "Mostly in one person's head, or it changes faster than anyone can write it down",
                points: 15,
            },
        ],
    },
    {
        id: 'inventory',
        area: 'visibility',
        prompt: 'When you need to know if material or parts are actually on hand, how sure are you?',
        type: 'single',
        options: [
            { value: 'trusted', label: 'The team can trust the numbers in the system', points: 85 },
            {
                value: 'check_shelf',
                label: 'Someone usually checks the shelf or calls the floor, because the system is often off',
                points: 40,
            },
            {
                value: 'mid_job',
                label: 'The shop often finds out mid-job that something is short',
                points: 15,
            },
        ],
    },
    {
        id: 'tribal_knowledge',
        area: 'systems',
        alsoAreas: ['profile'],
        prompt:
            'If the person who knows quoting, scheduling, or a key process were out for two weeks, how would the work run?',
        type: 'single',
        options: [
            {
                value: 'covered',
                label: 'Someone else can step in from documented steps and the system',
                points: 85,
            },
            {
                value: 'manage',
                label: 'The shop would manage, but a few things would stall or wait',
                points: 45,
            },
            {
                value: 'pause',
                label: 'A lot of it would pause or go wrong until they got back',
                points: 15,
            },
        ],
    },
    {
        id: 'reporting',
        area: 'visibility',
        prompt: 'How do you get a clear picture of on-time delivery, backlog, and what is late?',
        type: 'single',
        options: [
            { value: 'live', label: 'Live or daily numbers the team trusts', points: 90 },
            { value: 'weekly', label: 'Weekly reports that take time to assemble', points: 50 },
            {
                value: 'gut',
                label: 'Mostly by feel, or only when a customer complains',
                points: 15,
            },
        ],
    },
    {
        id: 'ai_before',
        area: 'ai',
        prompt: 'Have you put AI or automation to work on any shop or office process?',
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
        prompt: 'Do you have a clear plan for where AI or automation should take work off the team first?',
        type: 'single',
        options: [
            { value: 'clear', label: 'Yes, a clear plan tied to real bottlenecks', points: 90 },
            { value: 'ideas', label: 'Ideas, but no plan', points: 45 },
            { value: 'none', label: 'No plan yet', points: 20 },
        ],
    },
    {
        id: 'interest',
        area: null,
        leadFlagOnly: true,
        prompt: 'Where is the company with interest in tightening this up?',
        type: 'single',
        options: [
            { value: 'curious', label: 'Curious, but not sure yet' },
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
    if (answers.rekey_hours === '21_plus') {
        lines.push('The office spends 21 or more hours a week re-typing the same order details.');
    }
    if (answers.quote_speed === 'week_or_more') {
        lines.push('Quotes often take a week or more, or wait on whoever is available.');
    }
    if (answers.lost_quotes === 'often' || answers.lost_quotes === 'unknown') {
        lines.push('Quote requests often stall, or the team cannot tell how many are lost.');
    }
    if (answers.spec_errors === 'often' || answers.spec_errors === 'monthly') {
        lines.push(
            'Jobs are starting, or getting part-way through, with the wrong revision or a missing spec often enough to cost real rework.',
        );
    }
    if (answers.status_updates === 'wait') {
        lines.push('Customer status questions often wait until the right person is free.');
    }
    if (answers.scheduling === 'in_head') {
        lines.push("The production schedule lives mostly in one person's head.");
    }
    if (answers.inventory === 'mid_job') {
        lines.push('Shortages often show up mid-job.');
    }
    if (answers.tribal_knowledge === 'pause') {
        lines.push('If a key person were out for two weeks, a lot of the work would pause or go wrong.');
    }
    if (answers.document_control === 'hunt') {
        lines.push('People still hunt folders, email, or a colleague for the current drawing or spec.');
    }
    if (answers.reporting === 'gut') {
        lines.push('On-time delivery and backlog are mostly known by feel, or when a customer complains.');
    }
    if (answers.ai_plan === 'none') {
        lines.push('There is no clear plan yet for where AI or automation should take work off the team first.');
    }
    if (answers.order_systems === 'scattered') {
        lines.push('Accepted orders still live mostly in email, spreadsheets, or paper.');
    }
    return lines.slice(0, 3);
}

export function bandCopy(overall) {
    if (overall < 40) {
        return {
            band: 'early',
            suggestion:
                'A lot of the basics still live in inboxes, spreadsheets, or one person\'s head. The useful next step is usually one clear system for orders and status, not a pile of new tools.',
        };
    }
    if (overall < 70) {
        return {
            band: 'mixed',
            suggestion:
                'Some pieces already work, and some gaps are costing time in quotes, rework, or office chase. A focused review can name the one fix that helps most first.',
        };
    }
    return {
        band: 'strong',
        suggestion:
            'The shop already has more structure than most. AI and automation can go deeper on quote speed, status, and handoffs, rather than starting from zero.',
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
        if (q.optional) return true;
        if (q.type === 'multi') return Array.isArray(answers[q.id]) && answers[q.id].length > 0;
        return Boolean(answers[q.id]);
    });
}

export function companyComplete(answers) {
    return String(answers.company || '').trim().length > 0;
}

/** Payload for optional webhook. No secrets. */
export function buildResultPayload(answers, scores, fit) {
    const industryLabel = labelFor('industry', answers.industry);
    return {
        source: 'corefix-ai-ready-manufacturing',
        submittedAt: new Date().toISOString(),
        contact: {
            firstName: String(answers.firstName || '').trim(),
            lastName: String(answers.lastName || '').trim(),
            email: String(answers.email || '').trim().toLowerCase(),
            company: String(answers.company || '').trim(),
            website: String(answers.website || '').trim(),
            industry: String(industryLabel || answers.industry || '').trim(),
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
