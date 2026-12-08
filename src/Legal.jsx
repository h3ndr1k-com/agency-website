import { Link } from 'react-router-dom';
import SeoHead from './SeoHead.jsx';
import { SiteNavbar, Footer, SectionLabel, BookingCta } from './shared.jsx';
import { EMAIL } from './seo.js';

function LegalShell({ path, title, children }) {
    return (
        <div className="w-full min-h-screen font-sans bg-[#0A0A0A] text-white selection:bg-amber-500 selection:text-black relative">
            <SeoHead path={path} />
            <SiteNavbar />
            <main className="pt-32 pb-24 px-6">
                <div className="max-w-3xl mx-auto">
                    <div className="mb-6">
                        <SectionLabel>Legal · DRAFT</SectionLabel>
                    </div>
                    <p className="text-amber-500 text-xs font-ui uppercase tracking-[0.2em] mb-6">
                        Draft. Not lawyer-reviewed. Not final legal advice. This page is noindex until reviewed.
                    </p>
                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-[-0.02em] mb-10">{title}</h1>
                    <div className="prose-legal space-y-6 text-zinc-400 text-sm md:text-base leading-relaxed">{children}</div>
                    <p className="mt-16 text-zinc-500 text-sm">
                        Questions:{' '}
                        <a href={`mailto:${EMAIL}`} className="text-amber-500 hover:text-white">
                            {EMAIL}
                        </a>
                        {' · '}
                        <Link to="/" className="text-amber-500 hover:text-white">
                            Home
                        </Link>
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export function Privacy() {
    return (
        <LegalShell path="/privacy" title="Privacy Policy">
            <p>
                <strong className="text-white">Status:</strong> DRAFT. Not lawyer-reviewed. Do not treat this as an
                approved policy.
            </p>
            <p>
                CoreFix operates corefix.app. This draft sketch covers contact by email, calendar bookings via Cal.com,
                and ordinary site requests. It is a placeholder until lawyer-reviewed text replaces it.
            </p>
            <h2 className="text-white text-xl font-bold pt-4">What may be collected</h2>
            <ul className="list-disc pl-5 space-y-2">
                <li>Contact details you send by email to {EMAIL}</li>
                <li>Booking details when you schedule via Cal.com</li>
                <li>Ordinary server logs for the website host</li>
            </ul>
            <h2 className="text-white text-xl font-bold pt-4">Contact</h2>
            <p>
                CoreFix · {EMAIL}. No street address or phone is published.
            </p>
        </LegalShell>
    );
}

export function Terms() {
    return (
        <LegalShell path="/terms" title="Terms of Use">
            <p>
                <strong className="text-white">Status:</strong> DRAFT. Not lawyer-reviewed. Do not treat this as approved
                terms.
            </p>
            <p>
                By using corefix.app or booking an intro call with CoreFix, you agree that this page is only a draft
                placeholder until lawyer-reviewed terms replace it.
            </p>
            <h2 className="text-white text-xl font-bold pt-4">Site and bookings</h2>
            <p>
                Content is for information. Calendar bookings are introductory unless a separate written agreement says
                otherwise. Paid work is scoped in writing.
            </p>
            <h2 className="text-white text-xl font-bold pt-4">Contact</h2>
            <p>{EMAIL}</p>
        </LegalShell>
    );
}

export function NotFound() {
    return (
        <div className="w-full min-h-screen font-sans bg-[#0A0A0A] text-white flex flex-col">
            <SeoHead path="/404" />
            <SiteNavbar />
            <main className="flex-1 flex flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
                <p className="text-amber-500 text-xs font-ui uppercase tracking-[0.25em] mb-6">404</p>
                <h1 className="text-4xl md:text-6xl font-bold mb-6">Page not found</h1>
                <p className="text-zinc-400 mb-10 max-w-md">
                    That URL is not part of CoreFix. Head home or book a 20 minute scope call.
                </p>
                <div className="flex flex-wrap gap-4 justify-center items-center">
                    <Link
                        to="/"
                        className="px-7 py-4 bg-amber-500 text-black font-bold text-[11px] font-ui uppercase tracking-[0.2em] hover:bg-zinc-300"
                    >
                        Home
                    </Link>
                    <BookingCta filled={false} />
                </div>
            </main>
            <Footer />
        </div>
    );
}
