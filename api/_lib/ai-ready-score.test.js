import assert from 'node:assert/strict';
import test from 'node:test';
import {
    emptyAnswers,
    evaluateFit,
    scoreAnswers,
} from '../../src/aiReadyQuiz.js';

function filledAnswers(overrides = {}) {
    return {
        ...emptyAnswers(),
        firstName: 'Ada',
        lastName: 'Lovelace',
        email: 'ada@example.com',
        decision: 'decides',
        revenue: '500k_1m',
        team: '2_5',
        industry: 'professional services',
        crm: 'none',
        tools: '11_20',
        stack_clarity: 'complexity',
        repetitive_hours: '21_plus',
        time_tasks: ['admin', 'followup'],
        lead_system: 'no',
        speed_to_lead: 'never',
        pipeline: 'poor',
        sales_challenges: ['slow_followup', 'no_pipeline'],
        support: 'none',
        satisfaction: 'none',
        dashboard: 'no',
        decisions: 'gut',
        ai_before: 'no',
        ai_plan: 'none',
        interest: 'curious',
        company: 'Analytical Engines',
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

test('highlights mention no CRM when selected', () => {
    const scores = scoreAnswers(filledAnswers({ crm: 'none' }));
    assert.ok(scores.highlights.some((line) => /do not have a CRM/i.test(line)));
});
