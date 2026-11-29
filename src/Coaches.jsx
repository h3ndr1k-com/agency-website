import { Link } from 'react-router-dom';
import PageShell, { Prose, PageH2 } from './PageShell.jsx';
import { BookingCta } from './shared.jsx';
import { AUDIT_PRICE_VISIBLE, SETUP_PRICE, MONTHLY_PRICE, INSIGHTS } from './seo.js';

const COACH_SPOKES = INSIGHTS.filter((a) =>
    [
        '/insights/ai-for-life-coaches',
        '/insights/ai-for-executive-coaches',
        '/insights/chatgpt-for-coaches',
        '/insights/ai-coach-vs-consultant',
    ].includes(a.path)
);

export default function CoachesPage() {
    return (
        <PageShell path="/coaches" label="Coaches">
            <Prose>
                <p>
                    If you coach people for a living, a lot of the drain is not the coaching itself. It is the notes, the
                    follow-up, the scheduling, and the content you are told you must keep posting. I help coaches in the
                    US and English-speaking Canada put AI on that work, carefully, so the coaching stays human.
                </p>
            </Prose>

            <PageH2>What we might look at</PageH2>
            <Prose>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Session notes and recap emails</li>
                    <li>Intake and scheduling</li>
                    <li>Follow-up sequences that you still approve</li>
                    <li>
                        A practical way to use ChatGPT or similar tools without pasting private client detail into a
                        random prompt box
                    </li>
                </ul>
            </Prose>

            <PageH2>What we will not do</PageH2>
            <Prose>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Replace you with a bot that &quot;coaches&quot; your clients</li>
                    <li>Promise a lead-gen machine</li>
                    <li>Pretend one tool works for every niche</li>
                </ul>
            </Prose>

            <PageH2>How it works</PageH2>
            <Prose>
                <ol className="list-decimal pl-5 space-y-3">
                    <li>Free 30-minute AI interview</li>
                    <li>Paid audit, starting at {AUDIT_PRICE_VISIBLE}</li>
                    <li>Setup at {SETUP_PRICE}</li>
                    <li>Monthly check-in at {MONTHLY_PRICE}</li>
                </ol>
                <p>
                    Full detail on{' '}
                    <Link to="/services" className="text-amber-500 hover:text-white">
                        how I work
                    </Link>{' '}
                    and{' '}
                    <Link to="/pricing" className="text-amber-500 hover:text-white">
                        pricing
                    </Link>
                    .
                </p>
            </Prose>

            <PageH2>Guides for coaches</PageH2>
            <ul className="mt-4 space-y-3 max-w-3xl">
                {COACH_SPOKES.map((a) => (
                    <li key={a.path}>
                        <Link to={a.path} className="text-amber-500 hover:text-white transition-colors">
                            {a.listTitle}
                        </Link>
                        <span className="text-zinc-400 text-sm">: {a.blurb}</span>
                    </li>
                ))}
            </ul>

            <div className="mt-12">
                <BookingCta />
            </div>
        </PageShell>
    );
}
