import { Link } from 'react-router-dom';
import PageShell, { Prose, PageH2, FaqList } from './PageShell.jsx';
import { BookingCta } from './shared.jsx';
import { AUDIT_PRICE_VISIBLE, SETUP_PRICE, MONTHLY_PRICE, PRICING_FAQS } from './seo.js';

const ROWS = [
    {
        step: 'AI interview (30 minutes)',
        price: 'Free',
        get: 'A straight conversation about how you work and whether AI, and whether I, can help',
    },
    {
        step: 'Audit',
        price: `Starting at ${AUDIT_PRICE_VISIBLE}`,
        get: 'A written plan: what to do, what to skip, and what setup would take',
    },
    {
        step: 'Setup',
        price: SETUP_PRICE,
        get: 'I build the first system with you',
    },
    {
        step: 'Monthly check-in',
        price: MONTHLY_PRICE,
        get: 'I keep it working and decide the next improvement',
    },
];

export default function PricingPage() {
    return (
        <PageShell path="/pricing" label="Pricing" showCta={false}>
            <Prose>
                <p>
                    The first conversation is free. If we continue, the audit starts at {AUDIT_PRICE_VISIBLE}. Setup and
                    the monthly plan will be priced in the open once those figures are set. All prices on this page are
                    in CAD. I work with clients in the US and in Canada. How a US client is invoiced is confirmed on the
                    call. I am not publishing a converted figure in another currency.
                </p>
            </Prose>

            <PageH2>The ladder</PageH2>
            <div className="overflow-x-auto border border-white/25 max-w-4xl">
                <table className="w-full text-left text-sm">
                    <thead className="bg-[#111] text-[10px] font-ui uppercase tracking-[0.2em] text-zinc-400">
                        <tr>
                            <th className="px-5 py-4 font-medium">Step</th>
                            <th className="px-5 py-4 font-medium">Price</th>
                            <th className="px-5 py-4 font-medium">What you get</th>
                        </tr>
                    </thead>
                    <tbody>
                        {ROWS.map((row) => (
                            <tr key={row.step} className="border-t border-white/15">
                                <td className="px-5 py-5 text-white font-semibold align-top">{row.step}</td>
                                <td className="px-5 py-5 text-amber-500 font-mono text-xs md:text-sm align-top whitespace-nowrap">
                                    {row.price}
                                </td>
                                <td className="px-5 py-5 text-zinc-300 align-top">{row.get}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className="mt-4 text-zinc-500 text-xs max-w-3xl">
                Setup and monthly lines show placeholders until those figures are set. Do not treat them as a quote.
            </p>

            <PageH2>FAQ</PageH2>
            <FaqList faqs={PRICING_FAQS} />

            <div className="mt-12">
                <BookingCta />
            </div>

            <p className="mt-10 text-zinc-400 text-sm">
                See{' '}
                <Link to="/services" className="text-amber-500 hover:text-white">
                    how I work
                </Link>{' '}
                and the{' '}
                <Link to="/insights/ai-consultant-cost" className="text-amber-500 hover:text-white">
                    AI consultant cost guide
                </Link>
                .
            </p>
        </PageShell>
    );
}
