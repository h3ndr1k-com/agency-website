import { Link } from 'react-router-dom';
import PageShell, { Prose, PageH2 } from './PageShell.jsx';
import { BookingCta } from './shared.jsx';
import { AUDIT_PRICE_VISIBLE } from './seo.js';

export default function SmallBusinessPage() {
    return (
        <PageShell path="/small-business" label="Small business">
            <Prose>
                <p>
                    If you run a small business and you do not have a developer on staff, most &quot;AI consulting&quot;
                    you will find is either a huge firm or a generic agency page. I work 1:1, remotely, with owners in
                    the US and English-speaking Canada. We start with a free 30-minute interview and, if it is a fit, a
                    paid audit starting at {AUDIT_PRICE_VISIBLE}.
                </p>
            </Prose>

            <PageH2>What we might look at</PageH2>
            <Prose>
                <p>
                    Lead follow-up, intake, scheduling, quotes, internal notes, and the admin that sits in your inbox.
                    The point is one or two systems you will actually use.
                </p>
            </Prose>

            <PageH2>What we will not do</PageH2>
            <Prose>
                <ul className="list-disc pl-5 space-y-2">
                    <li>A six-month transformation roadmap you cannot staff</li>
                    <li>A chatbot slapped on the site and called a strategy</li>
                </ul>
                <p>
                    See{' '}
                    <Link to="/services" className="text-amber-500 hover:text-white">
                        how I work
                    </Link>
                    ,{' '}
                    <Link to="/pricing" className="text-amber-500 hover:text-white">
                        pricing
                    </Link>
                    , and the{' '}
                    <Link to="/insights/ai-consultant-cost" className="text-amber-500 hover:text-white">
                        cost guide
                    </Link>
                    .
                </p>
            </Prose>

            <div className="mt-12">
                <BookingCta />
            </div>
        </PageShell>
    );
}
