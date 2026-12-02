import assert from 'node:assert/strict';
import test from 'node:test';
import {
    FIT_QUESTIONS,
    SCORED_QUESTIONS,
    emptyAnswers,
    evaluateFit,
    scoreAnswers,
    buildResultPayload,
} from '../../src/aiReadyQuiz.js';
import {
    canAdvanceQuestion,
    isAnswered,
    surveyProgress,
} from '../../src/pollSurveyAnswers.js';

function filledAnswers(overrides = {}) {
    return {
        ...emptyAnswers(),
        firstName: 'Ada',
        lastName: 'Lovelace',
        email: 'ada@example.com',
        decision: 'decides',
        revenue: '500k_1m',
        team: '2_5',
        industry: 'fabrication',
        time_back: 'faster quotes',
        order_systems: 'scattered',
        document_control: 'hunt',
        rekey_hours: '21_plus',
        pain_tasks: ['quoting', 'rekey'],
        quote_speed: 'week_or_more',
        lost_quotes: 'often',
        spec_errors: 'monthly',
        status_updates: 'wait',
        scheduling: 'in_head',
        inventory: 'mid_job',
        tribal_knowledge: 'pause',
        reporting: 'gut',
        ai_before: 'no',
        ai_plan: 'none',
        interest: 'curious',
        company: 'Shop Example Co',
        website: 'https://example.com',
        ...overrides,
    };
}

test('same answers always produce the same overall and area scores', () => {
    const a = filledAnswers();
    const first = scoreAnswers(a);
    const second = scoreAnswers(a);
    assert.deepEqual(first, second);
    assert.equal(typeof first.overall, 'number');
    assert.ok(first.overall >= 0 && first.overall <= 100);
    assert.equal(Object.keys(first.areas).length, 7);
});

test('interest flag does not change scores', () => {
    const curious = scoreAnswers(filledAnswers({ interest: 'curious' }));
    const ready = scoreAnswers(filledAnswers({ interest: 'ready' }));
    assert.equal(curious.overall, ready.overall);
    assert.deepEqual(curious.areas, ready.areas);
});

test('optional time_back does not change scores', () => {
    const withDesire = scoreAnswers(filledAnswers({ time_back: 'fewer late jobs' }));
    const blank = scoreAnswers(filledAnswers({ time_back: '' }));
    assert.equal(withDesire.overall, blank.overall);
    assert.deepEqual(withDesire.areas, blank.areas);
});

test('fit: under 500k is not an audit fit even for decision makers', () => {
    const fit = evaluateFit(filledAnswers({ revenue: '250k_500k', decision: 'decides', team: '2_5' }));
    assert.equal(fit.under500k, true);
    assert.equal(fit.auditFit, false);
    assert.equal(fit.isDecisionMaker, true);
});

test('fit: decision maker at or above 500k with a team is audit fit', () => {
    const fit = evaluateFit(filledAnswers({ revenue: '500k_1m', decision: 'decides', team: '6_20' }));
    assert.equal(fit.auditFit, true);
    assert.equal(fit.isSolo, false);
});

test('fit: solo above 500k is flagged but still auditFit for CTA rules', () => {
    const fit = evaluateFit(filledAnswers({ revenue: '1m_5m', decision: 'decides', team: 'solo' }));
    assert.equal(fit.isSolo, true);
    assert.equal(fit.under500k, false);
    assert.equal(fit.auditFit, true);
});

test('highlights mention re-typing when rekey_hours is 21_plus', () => {
    const scores = scoreAnswers(filledAnswers({ rekey_hours: '21_plus' }));
    assert.ok(scores.highlights.some((line) => /re-typing/i.test(line)));
});

test('multi-select averages option points', () => {
    // quoting 35 + rekey 25 -> multi average 30
    assert.equal(Math.round((35 + 25) / 2), 30);
    const one = scoreAnswers(filledAnswers({ pain_tasks: ['quoting'], rekey_hours: 'under_5' }));
    const two = scoreAnswers(filledAnswers({ pain_tasks: ['quoting', 'rekey'], rekey_hours: 'under_5' }));
    // time area averages rekey_hours (under_5 = 85) with pain_tasks
    assert.equal(one.areas.time, Math.round((85 + 35) / 2)); // 60
    assert.equal(two.areas.time, Math.round((85 + 30) / 2)); // 58
});

test('survey progress is 0 before any answer; optional time_back can be skipped', () => {
    const questions = [...FIT_QUESTIONS, ...SCORED_QUESTIONS].map((q) => ({
        id: q.id,
        type: q.type || 'single',
        optional: Boolean(q.optional),
    }));
    const blank = emptyAnswers();
    assert.equal(surveyProgress(questions, blank), 0);

    const timeBack = FIT_QUESTIONS.find((q) => q.id === 'time_back');
    assert.ok(timeBack?.optional);
    assert.equal(isAnswered(timeBack, blank), false);
    assert.equal(canAdvanceQuestion(timeBack, blank), true);
    assert.equal(isAnswered(timeBack, { ...blank, time_back: 'faster quotes' }), true);
});

test('payload keeps shape and maps industry label; source is manufacturing', () => {
    const answers = filledAnswers();
    const scores = scoreAnswers(answers);
    const fit = evaluateFit(answers);
    const payload = buildResultPayload(answers, scores, fit);
    assert.equal(payload.source, 'corefix-ai-ready-manufacturing');
    assert.equal(payload.contact.industry, 'Fabrication or machining');
    assert.equal(payload.answers.order_systems, 'scattered');
    assert.equal(payload.answers.time_back, 'faster quotes');
    assert.ok(payload.scores.areas.systems !== undefined);
    assert.equal(typeof payload.fit.auditFit, 'boolean');
    assert.ok(Object.prototype.hasOwnProperty.call(payload.labels, 'interest'));
});

test('scored question ids match manufacturing draft', () => {
    const ids = SCORED_QUESTIONS.filter((q) => !q.leadFlagOnly).map((q) => q.id);
    assert.deepEqual(ids, [
        'order_systems',
        'document_control',
        'rekey_hours',
        'pain_tasks',
        'quote_speed',
        'lost_quotes',
        'spec_errors',
        'status_updates',
        'scheduling',
        'inventory',
        'tribal_knowledge',
        'reporting',
        'ai_before',
        'ai_plan',
    ]);
});
