import {
    ClaudeAI,
    Cursor,
    Github,
    GoogleGemini,
    Grok,
    Notion,
    OpenAI,
    PerplexityAI,
} from './toolLogos.jsx';
import { GridPattern } from './GridPattern.jsx';

const TOOLS = [
    { name: 'OpenAI', Icon: OpenAI },
    { name: 'Claude', Icon: ClaudeAI },
    { name: 'Gemini', Icon: GoogleGemini },
    { name: 'Cursor', Icon: Cursor },
    { name: 'Perplexity', Icon: PerplexityAI },
    { name: 'Notion', Icon: Notion },
    { name: 'GitHub', Icon: Github },
    { name: 'Grok', Icon: Grok },
];

/**
 * Compact tools/logos band under the homepage hero.
 * Inspired by Designali logos-01; CoreFix dark/amber, not full-viewport.
 */
export default function LogosBand() {
    return (
        <section
            aria-labelledby="logos-band-heading"
            className="relative w-full overflow-hidden border-b border-white/15 py-16 md:py-20"
        >
            <div className="absolute inset-0 z-0" aria-hidden="true">
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'linear-gradient(to bottom, #0A0A0A 0%, #0A0A0A 40%, transparent 100%), radial-gradient(ellipse at 50% 120%, rgba(245, 158, 11, 0.22) 0%, #0A0A0A 72%)',
                        opacity: 0.85,
                    }}
                />
                <div
                    className="pointer-events-none absolute bottom-[-12%] left-1/2 h-[60%] w-[120%] max-w-none -translate-x-1/2 [mask-image:linear-gradient(to_bottom,transparent,rgba(0,0,0,0.55))]"
                    style={{
                        transform: 'translateX(-50%) perspective(320px) rotateX(48deg)',
                    }}
                >
                    <GridPattern
                        width={50}
                        height={30}
                        className="h-full w-full fill-amber-500/10 stroke-amber-500/40"
                    />
                </div>
            </div>

            <div className="relative z-10 mx-auto w-full max-w-3xl px-6">
                <p
                    id="logos-band-heading"
                    className="mb-10 text-center text-sm md:text-base font-medium text-zinc-400 leading-relaxed"
                >
                    You already pay for a stack of AI tools. The gap is knowing which one to use where, so you save
                    time and money.
                </p>
                <div className="mx-auto max-w-lg">
                    <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 list-none m-0 p-0">
                        {TOOLS.map(({ name, Icon }) => (
                            <li key={name} className="text-zinc-300 hover:text-amber-500 transition-colors">
                                <span className="sr-only">{name}</span>
                                <Icon size={36} aria-hidden="true" className="opacity-90" />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
