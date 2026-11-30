/**
 * Standalone demo for PollSurvey (optional import). Not routed on the live site.
 * PrequelUI Animate — MIT — https://prequeluianimate.terravidhal.me
 */

import { PollSurvey } from './poll-survey.jsx';

const QUESTIONS = [
    {
        id: 'focus',
        prompt: 'Which area should get the most attention next?',
        description: 'Pick the one that would change your week the most.',
        options: [
            {
                id: 'search',
                label: 'Faster search',
                description: 'Results appear as you type, across every workspace.',
            },
            {
                id: 'onboarding',
                label: 'Clearer onboarding',
                description: 'A shorter first-run flow with a guided checklist.',
            },
            {
                id: 'mobile',
                label: 'A better mobile layout',
                description: 'The full workspace, comfortably usable on a phone.',
            },
            {
                id: 'integrations',
                label: 'More integrations',
                description: 'Connect the tools the team already uses.',
            },
        ],
    },
    {
        id: 'frequency',
        prompt: 'How often do you use the workspace?',
        options: [
            { id: 'daily', label: 'Every day' },
            { id: 'weekly', label: 'A few times a week' },
            { id: 'monthly', label: 'A few times a month' },
            { id: 'rarely', label: 'Rarely' },
        ],
    },
];

export default function PollSurveyDemo() {
    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-[#0A0A0A] px-4 py-12 sm:px-6">
            <PollSurvey
                questions={QUESTIONS}
                title="Release survey"
                description="Sample questions to preview the PollSurvey UI."
                seed={23}
            />
        </main>
    );
}
