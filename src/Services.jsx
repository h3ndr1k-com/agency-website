import { Link } from 'react-router-dom';
import PageShell, { Prose, PageH2, FaqList } from './PageShell.jsx';
import { BookingCta } from './shared.jsx';
import { OFFER_STEPS, SERVICES_FAQS } from './seo.js';

export default function ServicesPage() {
    return (
        <PageShell path="/services" label="Work with me" showCta={false}>
            <Prose>
                <p>
                    Here is how the work runs. I start with a discovery call, not a software pitch. If we both want to
                    continue, I write the AI audit, then we decide whether to set something up and whether to stay on
                    with monthly maintenance. I work with owners and leadership teams of established businesses above
                    500k a year in annual revenue, with a team, in the US and English-speaking Canada. That can include
                    lead follow-up tools when speed matters, among other systems a firm might need. I do not promise a
                    one-minute response as my own SLA.
                </p>
                <p>
                    Prices are not published on this site right now. Scope and fee are confirmed before any paid work.
                </p>
            </Prose>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
                {OFFER_STEPS.map((step) => (
                    <div
                        key={step.num}
                        className="p-8 md:p-10 bg-[#0A0A0A] border border-white/50 hover:border-amber-500 transition-colors"
                    >
                        <span className="text-[10px] font-ui font-bold uppercase tracking-[0.25em] text-amber-500">
                            · {step.num}
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-white mt-4 mb-4 tracking-tight">
                            {step.title}
                        </h2>
                        <p className="text-zinc-300 text-sm leading-relaxed mb-4">{step.desc}</p>
                        <ul className="space-y-2">
                            {step.details.map((d) => (
                                <li key={d} className="flex items-start gap-3 text-zinc-400 text-sm">
                                    <span className="w-1 h-1 bg-amber-500 mt-2 flex-shrink-0" />
                                    {d}
                                </li>
                            ))}
                        </ul>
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
                <Link to="/ai-ready" className="text-amber-500 hover:text-white">
                    the AI readiness quiz
                </Link>{' '}
                and{' '}
                <Link to="/about" className="text-amber-500 hover:text-white">
                    about
                </Link>
                .
            </p>
        </PageShell>
    );
}
