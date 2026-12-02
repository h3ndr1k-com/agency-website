/**
 * Pure helpers for PollSurvey progress vs advance rules.
 * Optional questions may be skipped (can advance) but only count toward
 * progress when they actually have an answer.
 */

export function isAnswered(question, answers) {
    if (!question) return false;
    const value = answers[question.id];
    if (question.type === 'multi') return Array.isArray(value) && value.length > 0;
    if (question.type === 'text') return typeof value === 'string' && value.trim().length > 0;
    return typeof value === 'string' && value.length > 0;
}

export function canAdvanceQuestion(question, answers) {
    if (!question) return false;
    if (question.optional) return true;
    return isAnswered(question, answers);
}

export function surveyProgress(questions, answers) {
    if (!questions?.length) return 0;
    const answeredCount = questions.filter((entry) => isAnswered(entry, answers)).length;
    return Math.round((answeredCount / questions.length) * 100);
}
