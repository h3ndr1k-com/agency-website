import { Link } from 'react-router-dom';
import PageShell, { Prose, PageH2 } from './PageShell.jsx';
import { BookingCta } from './shared.jsx';
import { AUDIT_PRICE_VISIBLE, EMAIL, LINKEDIN_URL } from './seo.js';

export default function AboutPage() {
    return (
        <PageShell path="/about" label="About" showCta={false}>
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                <div>
                    <div className="relative aspect-[3/4] max-w-md overflow-hidden border border-white/20">
                        <img
                            src="/Hendrik.jpg"
                            alt="Hendrik Kaiser, AI Growth Architect at CoreFix"
                            width={800}
                            height={1067}
                            className="absolute inset-0 w-full h-full object-cover object-top grayscale"
                            loading="eager"
                            decoding="async"
                        />
                    </div>
                </div>
                <Prose>
                    <p>
                        I am Hendrik Kaiser, an AI Growth Architect. I work under the name CoreFix.
                    </p>
                    <p>
                        I work 1:1, remotely, with owners and leadership teams of established businesses above 500k a
                        year in the US and English-speaking Canada. The goal is to get AI working in the business,
                        without hiring a developer.
                    </p>
                    <p>
                        The path is a free 30-minute AI interview, then a paid audit starting at {AUDIT_PRICE_VISIBLE},
                        then setup and a monthly check-in if we both want that.
                    </p>
                    <p>
                        I will tell you when I am not the right fit. I will not invent results, case-study numbers, or a
                        team I do not have.
                    </p>
                </Prose>
            </div>

            <PageH2>Contact</PageH2>
            <Prose>
                <p>
                    Email:{' '}
                    <a href={`mailto:${EMAIL}`} className="text-amber-500 hover:text-white">
                        {EMAIL}
                    </a>
                </p>
                <p>
                    LinkedIn:{' '}
                    <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-amber-500 hover:text-white">
                        linkedin.com/in/hendrikcorefix
                    </a>
                </p>
                <p>No street address and no phone are published. Booking is through the interview link below.</p>
            </Prose>

            <div className="mt-10">
                <BookingCta />
            </div>

            <p className="mt-10 text-zinc-400 text-sm">
                See{' '}
                <Link to="/services" className="text-amber-500 hover:text-white">
                    how I work
                </Link>{' '}
                and{' '}
                <Link to="/pricing" className="text-amber-500 hover:text-white">
                    what I charge
                </Link>
                .
            </p>
        </PageShell>
    );
}
