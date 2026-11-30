import { Link } from 'react-router-dom';
import PageShell, { Prose, PageH2, FaqList } from './PageShell.jsx';
import { BookingCta } from './shared.jsx';
import { AUDIT_PRICE_VISIBLE, SETUP_PRICE, MONTHLY_PRICE, SERVICES_FAQS } from './seo.js';

const STEPS = [
    {
        num: '01',
        title: 'Free 30-minute AI interview',
        body: 'You tell me how the business runs today. I ask about the work that eats time: follow-up, intake, notes, content, scheduling, quotes. That can include lead follow-up tools when speed matters, among other systems a firm might need. I do not promise a one-minute response as my own SLA. I will tell you, honestly, whether AI is likely to help, and whether I am the right person. This is the intro call on my calendar. No charge, and no hard sell at the end of the 30 minutes.',
    },
    {
        num: '02',
        title: `Paid audit, starting at ${AUDIT_PRICE_VISIBLE}`,
        body: 'If we go ahead, I go deeper and you get a written audit: what is worth automating, what to leave alone, tools I would and would not use, and what setup would involve. The CA$2,500 figure is TENTATIVE until I confirm it is final. The price is in CAD.',
    },
    {
        num: '03',
        title: `Setup, ${SETUP_PRICE}`,
        body: 'I implement the first system with you. You should be able to explain what it does. I do not drop a tool on you and disappear. The setup price is not published yet.',
    },
    {
        num: '04',
        title: `Monthly check-in, ${MONTHLY_PRICE}`,
        body: 'A regular pass to see what is working, fix what is not, and decide the next small improvement. Placeholder until the price is set.',
    },
];

export default function ServicesPage() {
    return (
        <PageShell path="/services" label="Work with me" showCta={false}>
            <Prose>
                <p>
                    Here is how the work runs. I start with a conversation, not a software pitch. If we both want to
                    continue, I write the audit, then we decide whether to set something up and whether to stay on month
                    to month. I work with owners and leadership teams of established businesses above 500k a year in
                    annual revenue, with a team, in the US and English-speaking Canada.
                </p>
            </Prose>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
                {STEPS.map((step) => (
                    <div key={step.num} className="p-8 md:p-10 bg-[#0A0A0A] border border-white/50 hover:border-amber-500 transition-colors">
                        <span className="text-[10px] font-ui font-bold uppercase tracking-[0.25em] text-amber-500">
                            · {step.num}
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-white mt-4 mb-4 tracking-tight">{step.title}</h2>
                        <p className="text-zinc-300 text-sm leading-relaxed">{step.body}</p>
                    </div>
                ))}
            </div>

            <PageH2>What I do not do</PageH2>
            <Prose>
                <p>
                    I do not sell a generic chatbot as a strategy. I do not pretend a weekend of tool logins is an
                    &quot;AI transformation.&quot; I do not take on work that should be a law firm, an accounting firm,
                    or a 50-person consultancy.
                </p>
            </Prose>

            <PageH2>FAQ</PageH2>
            <FaqList faqs={SERVICES_FAQS} />

            <div className="mt-12 flex flex-wrap gap-4">
                <BookingCta />
            </div>

            <p className="mt-10 text-zinc-400 text-sm">
                Also see{' '}
                <Link to="/pricing" className="text-amber-500 hover:text-white">
                    pricing
                </Link>
                ,{' '}
                <Link to="/ai-ready" className="text-amber-500 hover:text-white">
                    the AI readiness quiz
                </Link>
                , and{' '}
                <Link to="/about" className="text-amber-500 hover:text-white">
                    about
                </Link>
                .
            </p>
        </PageShell>
    );
}
