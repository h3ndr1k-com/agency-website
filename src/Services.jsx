import { Link } from 'react-router-dom';
import PageShell, { Prose, PageH2, FaqList } from './PageShell.jsx';
import { BookingCta } from './shared.jsx';
import { OFFER_STEPS, SERVICES_FAQS } from './seo.js';
import VoiceBookingConsole from './VoiceBookingConsole.jsx';

export default function ServicesPage() {
    return (
        <PageShell path="/services" label="The audit" showCta={false}>
            <div className="max-w-3xl mb-14 md:mb-16">
                <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                    A paid engagement, $5,000 to $10,000. Hendrik interviews the owner and the key people, maps where
                    manual work and spreadsheets leak money, and delivers a scorecard with the cost of each problem and
                    the ROI of fixing it.
                </p>
                <p className="mt-4 text-zinc-300 text-sm md:text-base leading-relaxed">
                    The audit stands on its own. Automations, voice agents, and custom tools are optional and sold
                    separately after the scorecard. Manufacturers first. Other established businesses are welcome.
                </p>
                <p className="mt-6 text-4xl md:text-5xl font-black text-white tracking-[-0.04em]">$5k to $10k</p>
            </div>

            <VoiceBookingConsole className="mb-14 md:mb-16" />
            <p className="text-zinc-400 text-sm mb-10 max-w-2xl">
                The voice demo is an example of a build. It is not the audit.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
                    or a 50-person consultancy. Implementation is not bundled into the audit.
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
