import PageShell, { Prose, PageH2 } from './PageShell.jsx';
import { BookingCta } from './shared.jsx';
import { EMAIL, LINKEDIN_URL } from './seo.js';
import Capabilities from './Capabilities.jsx';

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
 * git history has no quote from that client that can be shown without
 * naming the company or its tools. The slot below is a placeholder only.
 * Do not invent quote text. Attribution stays "Operations lead, manufacturing company".
 */

const SUBTITLE = 'AI growth architect, YouTube educator, speaker';

export default function AboutPage() {
    const evan = EVAN_TESTIMONIAL;
    return (
        <PageShell path="/about" label="About" showCta={false} subtitle={SUBTITLE}>
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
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
                <Prose>
                    <p>
                        I live in Montreal. CoreFix is the name I work under. I help established businesses above about
                        500k a year find and automate the busywork that eats their week.
                    </p>
                    <p>
                        I am a builder. I have built AI tools inside a real manufacturing operation. I like building
                        things for other people. I am a musician and a father.
                    </p>
                </Prose>
            </div>

            <PageH2>Why work with me</PageH2>
            <Prose>
                <p>
                    I have worked in mergers and acquisitions and in high-ticket sales. That is where I learned how a
                    whole business works: the operations, the sales, and the money.
                </p>
                <p>
                    If you have never worked with me, start there. I look at the business as a whole, not at one tool
                    in isolation.
                </p>
            </Prose>

            <PageH2>Testimonials</PageH2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
                <figure className="border border-white/20 bg-[#0A0A0A] p-6 md:p-8">
                    <p className="text-white font-bold text-base leading-snug mb-4">{evan.title}</p>
                    <blockquote>
                        <p className="text-zinc-300 text-sm md:text-base leading-relaxed">{evan.quote}</p>
                    </blockquote>
                    <figcaption className="mt-6 pt-6 border-t border-white/15 flex items-center gap-4">
                        <div>
                            <div className="text-white font-bold text-sm">{evan.name}</div>
                            <div className="text-zinc-400 text-[10px] font-ui uppercase tracking-[0.18em] mt-1">
                                {evan.role}
                            </div>
                        </div>
                        <img src={evan.logo} alt="Evitas AI logo" className="h-5 w-auto ml-auto opacity-90" />
                    </figcaption>
                </figure>

                <figure className="border border-dashed border-white/30 bg-[#0A0A0A] p-6 md:p-8">
                    <p className="text-[10px] font-ui uppercase tracking-[0.2em] text-amber-500 mb-4">Placeholder</p>
                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                        Quote not on file. Nothing is invented here.
                    </p>
                    <figcaption className="mt-6 pt-6 border-t border-white/15 text-white font-bold text-sm">
                        Operations lead, manufacturing company
                    </figcaption>
                </figure>
            </div>

            <Capabilities />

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
        </PageShell>
    );
}
