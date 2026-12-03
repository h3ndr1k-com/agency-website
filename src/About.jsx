import PageShell, { Prose, PageH2 } from './PageShell.jsx';
import { BookingCta, SectionLabel } from './shared.jsx';
import { EMAIL, LINKEDIN_URL } from './seo.js';
import Capabilities from './Capabilities.jsx';
import KineticGrid from './KineticGrid.jsx';

// Quote text and attribution restored verbatim from e0d5855
// ("Add Evan Gutman testimonial with Evitas AI logo"), src/App.jsx.
const EVAN_TESTIMONIAL = {
    title: 'The first person I call for an urgent handoff.',
    quote:
        'When a client project needed an urgent handoff, Hendrik was the first person I called. He got up to speed fast, took the meeting, and delivered with confidence. Honestly, his technical depth made him a better fit than I would have been. That is the kind of partner you want in your corner.',
    name: 'Evan Gutman',
    role: 'Evitas AI',
    logo: '/evitas-ai-logo-white.png',
    logoAlt: 'Evitas AI logo',
};

/*
 * TODO: Manufacturing client testimonial.
 * git history has no quote from that client that can be shown without
 * naming the company or its tools. Leave quote empty until a real,
 * non-identifying line exists. Do not invent quote text.
 * Attribution stays "Operations lead, manufacturing company".
 */
const MANUFACTURING_TESTIMONIAL = {
    quote: '',
    name: 'Operations lead, manufacturing company',
};

function TestimonialCard({ item }) {
    return (
        <figure className="border border-white/20 bg-[#0A0A0A] p-6 md:p-8">
            {item.title ? <p className="text-white font-bold text-base leading-snug mb-4">{item.title}</p> : null}
            <blockquote>
                <p className="text-zinc-300 text-sm md:text-base leading-relaxed">{item.quote}</p>
            </blockquote>
            <figcaption className="mt-6 pt-6 border-t border-white/15 flex items-center gap-4">
                <div>
                    <div className="text-white font-bold text-sm">{item.name}</div>
                    {item.role ? (
                        <div className="text-zinc-400 text-[10px] font-ui uppercase tracking-[0.18em] mt-1">
                            {item.role}
                        </div>
                    ) : null}
                </div>
                {item.logo ? (
                    <img src={item.logo} alt={item.logoAlt || ''} className="h-5 w-auto ml-auto opacity-90" />
                ) : null}
            </figcaption>
        </figure>
    );
}

const SUBTITLE = 'AI growth architect, YouTube educator, speaker';

export default function AboutPage() {
    const testimonials = [EVAN_TESTIMONIAL, MANUFACTURING_TESTIMONIAL].filter((item) => item.quote.trim());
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
                <div>
                    <SectionLabel>Work with me</SectionLabel>
                    <div className="mt-8">
                        <Prose>
                            <p>
                                I help established businesses above about 500k a year find the busywork that eats their
                                week and automate it.
                            </p>
                            <p>
                                I have worked in mergers and acquisitions and in high-ticket sales. That is where I
                                learned how a whole business works: the operations, the sales, and the money. If you are
                                new to me, that is the part to know.
                            </p>
                            <p>
                                I live in Montreal. CoreFix is the name I work under. I am a builder, a musician, and a
                                father. I have built AI tools inside a real manufacturing operation, and I like building
                                things for other people.
                            </p>
                        </Prose>
                    </div>
                </div>
            </div>

            <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden border-y border-white/15 py-16 md:py-24 mt-16">
                <KineticGrid />
                <div className="relative z-10 max-w-[1400px] mx-auto px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-start">
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-display text-white tracking-tight leading-[0.95] uppercase">
                        Testimonials
                    </h2>
                    <div className="flex flex-col gap-6">
                        {testimonials.map((item) => (
                            <TestimonialCard key={item.name} item={item} />
                        ))}
                    </div>
                </div>
            </section>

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
