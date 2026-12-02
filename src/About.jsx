import { Link } from 'react-router-dom';
import PageShell, { Prose, PageH2 } from './PageShell.jsx';
import { BookingCta } from './shared.jsx';
import { EMAIL, LINKEDIN_URL } from './seo.js';

// Quote text and attribution restored verbatim from e0d5855
// ("Add Evan Gutman testimonial with Evitas AI logo"), src/App.jsx.
const EVAN_TESTIMONIAL = {
    title: 'The first person I call for an urgent handoff.',
    quote:
        'When a client project needed an urgent handoff, Hendrik was the first person I called. He got up to speed fast, took the meeting, and delivered with confidence. Honestly, his technical depth made him a better fit than I would have been. That is the kind of partner you want in your corner.',
    name: 'Evan Gutman',
    role: 'Evitas AI',
    logo: '/evitas-ai-logo-white.png',
};

/*
 * TODO: Manufacturing client testimonial.
 * git log -S 'testimonial' and git log -S 'Evan' only turn up Evan Gutman's quote
 * (e0d5855) plus template lines the rebuild later called fake and removed
 * (efdb62e). The manufacturing work was a named case study, not a quote, and
 * that copy identifies the company and its tools (removed in e61439e). It
 * cannot be shown anonymously because no separate quote text exists. Do not
 * invent one.
 */

function AboutTestimonials() {
    const t = EVAN_TESTIMONIAL;
    return (
        <figure className="mt-6 max-w-md border border-white/20 bg-[#0A0A0A] p-6 md:p-8">
            <p className="text-white font-bold text-base leading-snug mb-4">{t.title}</p>
            <blockquote>
                <p className="text-zinc-300 text-sm md:text-base leading-relaxed">{t.quote}</p>
            </blockquote>
            <figcaption className="mt-6 pt-6 border-t border-white/15 flex items-center gap-4">
                <div>
                    <div className="text-white font-bold text-sm">{t.name}</div>
                    <div className="text-zinc-400 text-[10px] font-ui uppercase tracking-[0.18em] mt-1">{t.role}</div>
                </div>
                <img src={t.logo} alt="Evitas AI logo" className="h-5 w-auto ml-auto opacity-90" />
            </figcaption>
        </figure>
    );
}

export default function AboutPage() {
    return (
        <PageShell path="/about" label="About" showCta={false}>
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                <div>
                    <div className="group relative aspect-[3/4] max-w-md overflow-hidden border border-white/20">
                        <img
                            src="/Hendrik.jpg"
                            alt="Hendrik Kaiser"
                            width={800}
                            height={1067}
                            className="absolute inset-0 w-full h-full object-cover object-top grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-[filter,transform] duration-700 ease-out"
                            loading="eager"
                            decoding="async"
                        />
                    </div>
                    <AboutTestimonials />
                </div>
                <Prose>
                    <p>
                        I am Hendrik Kaiser. I live in Montreal, and CoreFix is the name I work under. I help
                        established businesses above about 500k a year find and automate the busywork that eats their
                        week.
                    </p>
                    <p>
                        I am a builder. I have built AI tools inside a real manufacturing operation, and I like
                        building things for other people. I am also a musician and a father.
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
                    <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-500 hover:text-white"
                    >
                        linkedin.com/in/hendrikcorefix
                    </a>
                </p>
                <p>No street address and no phone are published. Booking is through the discovery call link below.</p>
            </Prose>

            <div className="mt-10">
                <BookingCta />
            </div>

            <p className="mt-10 text-zinc-400 text-sm">
                See{' '}
                <Link to="/services" className="text-amber-500 hover:text-white">
                    how I work
                </Link>
                .
            </p>
        </PageShell>
    );
}
