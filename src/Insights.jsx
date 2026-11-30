import { Link } from 'react-router-dom';
import PageShell, { Prose, AuthorByline, PageH2 } from './PageShell.jsx';
import { BookingCta } from './shared.jsx';
import {
    AUDIT_PRICE_VISIBLE,
    SETUP_PRICE,
    MONTHLY_PRICE,
    INSIGHTS,
} from './seo.js';

export function InsightsIndex() {
    return (
        <PageShell path="/insights" label="Guides">
            <Prose>
                <p>
                    Short, dated notes and guides. I write these as Hendrik. They are not a news site and they are not
                    legal advice.
                </p>
            </Prose>
            <ul className="mt-10 space-y-6 max-w-3xl">
                {INSIGHTS.map((a) => (
                    <li key={a.path} className="border-b border-white/15 pb-6">
                        <Link to={a.path} className="text-xl md:text-2xl font-bold text-white hover:text-amber-500 transition-colors">
                            {a.listTitle}
                        </Link>
                        <p className="text-zinc-400 text-sm mt-2">{a.blurb}</p>
                    </li>
                ))}
            </ul>
        </PageShell>
    );
}

function InsightShell({ path, children }) {
    return (
        <PageShell path={path} label="Guide" narrow>
            <AuthorByline />
            {children}
            <div className="mt-14">
                <BookingCta />
            </div>
            <p className="mt-8 text-zinc-500 text-sm">
                <Link to="/insights" className="text-amber-500 hover:text-white">
                    All guides
                </Link>
                {' · '}
                <Link to="/coaches" className="text-amber-500 hover:text-white">
                    Coaches
                </Link>
                {' · '}
                <Link to="/pricing" className="text-amber-500 hover:text-white">
                    Pricing
                </Link>
            </p>
        </PageShell>
    );
}

export function InsightPrivacy() {
    return (
        <InsightShell path="/insights/ai-privacy-and-your-data">
            <Prose>
                <p>
                    If you work with clients in the United States, Canada, or the EU, you will hear a mix of real laws,
                    proposed bills, and dates that have already slipped. This page is a plain-English snapshot of the
                    rules I get asked about most. It is not legal advice. It is not a complete survey of every state or
                    province. Confirm anything that affects your business with a lawyer who works in your jurisdiction.
                </p>
            </Prose>

            <PageH2>Canada</PageH2>
            <Prose>
                <ul className="list-disc pl-5 space-y-4">
                    <li>
                        <strong className="text-white">PIPEDA</strong> is in force. It is the federal private-sector
                        privacy law that applies to personal information in the course of commercial activity, with
                        important provincial exceptions where a substantially similar law applies. Source: Office of the
                        Privacy Commissioner of Canada, PIPEDA guidance.
                    </li>
                    <li>
                        <strong className="text-white">AIDA (Bill C-27)</strong> is <strong className="text-white">not</strong>{' '}
                        law. Bill C-27 died when the 44th Parliament ended. The House was prorogued on 6 January 2025 and
                        Parliament was later dissolved on 23 March 2025. Canada does not have a federal AI Act in force.
                        Source: Parliament of Canada, Bill C-27; Speaker&apos;s prorogation communication, 6 January 2025.
                    </li>
                    <li>
                        <strong className="text-white">Bill C-36</strong> (the later federal AI and data proposal in the
                        45th Parliament, as discussed in 2026 material) was proposed, not law, as of the 28 Nov 2026
                        check. The earlier bill did not become law. Source: Parliament of Canada bill page; ISED
                        backgrounder; Library of Parliament summary dated 6 July 2026.
                    </li>
                    <li>
                        <strong className="text-white">Provincial privacy.</strong> Canada also has provincial
                        private-sector privacy laws. Quebec&apos;s Law 25, amending the Act respecting the protection of
                        personal information in the private sector (P-39.1), is one of them. Sections 12.1 and 17 are
                        often discussed for automated decision-making and for transborder disclosures; the official text
                        is on Légis Québec (version current to 15 October 2026 as of the 28 Nov check). Alberta and
                        British Columbia have their own private-sector statutes. This page is not a Quebec guide and does
                        not try to map every provincial rule. Flag Law 25 only so a Canadian reader is not told that
                        PIPEDA is the whole story.
                    </li>
                </ul>
            </Prose>

            <PageH2>United States</PageH2>
            <Prose>
                <ul className="list-disc pl-5 space-y-4">
                    <li>
                        There is no single, comprehensive federal AI law to present here as &quot;the US AI Act.&quot;
                    </li>
                    <li>
                        <strong className="text-white">Colorado, SB 26-189:</strong> approved 14 May 2026, generally
                        effective 1 January 2027, as confirmed from the official session-law PDF on 28 Nov 2026. Describe
                        it as a Colorado statute with that approval and effective date, not as a national US rule.
                    </li>
                </ul>
            </Prose>

            <PageH2>European Union</PageH2>
            <Prose>
                <p>
                    The EU AI Act timetable, as cited from official Commission and AI Act Service Desk material in the 28
                    Nov check: Annex III high-risk obligations apply from <strong className="text-white">2 December 2027</strong>;
                    Annex I (the aligned-legislation high-risk set) from{' '}
                    <strong className="text-white">2 August 2028</strong>. Name the official source and the date you last
                    checked.
                </p>
            </Prose>

            <PageH2>On the work itself</PageH2>
            <Prose>
                <p>
                    I will not ask you to paste sensitive client information into a consumer tool if we have a safer way
                    to work. The audit can include a short note on where data should and should not go. That is still not
                    legal advice and not a compliance certification.
                </p>
                <p>
                    Last reviewed 29 Nov 2026. I will date any later factual update. If a bill has become law, or a date
                    has moved, the page should say so, with a source, or the sentence should come out.
                </p>
            </Prose>
        </InsightShell>
    );
}

export function InsightCost() {
    return (
        <InsightShell path="/insights/ai-consultant-cost">
            <Prose>
                <p>
                    There is no single market price. Enterprise firms, marketplaces, and solo consultants charge very
                    different amounts, and a lot of public pages are listicles. Here is how I price the work, in CAD, for
                    clients in the US and Canada, and the questions I would ask any other consultant.
                </p>
            </Prose>

            <PageH2>How CoreFix is priced</PageH2>
            <Prose>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Free 30-minute AI interview</li>
                    <li>Audit starting at {AUDIT_PRICE_VISIBLE}</li>
                    <li>Setup: {SETUP_PRICE}</li>
                    <li>Monthly check-in: {MONTHLY_PRICE}</li>
                </ul>
                <p>
                    Prices are in CAD. No converted USD figure. The canonical list is on{' '}
                    <Link to="/pricing" className="text-amber-500 hover:text-white">
                        /pricing
                    </Link>
                    .
                </p>
            </Prose>

            <PageH2>Questions I would ask any consultant</PageH2>
            <Prose>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Is the fee hourly or project-based, and what is in writing?</li>
                    <li>Who actually does the work?</li>
                    <li>Is a monthly retainer real support, or just a Slack channel?</li>
                    <li>What do you get if you stop after the first conversation?</li>
                </ul>
                <p>
                    I am not publishing invented averages or a market study. Prefer clear scope over a number that looks
                    precise and is not.
                </p>
            </Prose>
        </InsightShell>
    );
}

export function InsightLifeCoaches() {
    return (
        <InsightShell path="/insights/ai-for-life-coaches">
            <Prose>
                <p>
                    AI can take some of the notes, follow-up, and admin off a life coach&apos;s plate. It should not
                    pretend to be the coach. Here is a practical way to think about that split, and when 1:1 help is
                    useful.
                </p>
            </Prose>
            <PageH2>Where AI can help</PageH2>
            <Prose>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Notes and recap emails after a session</li>
                    <li>Intake forms and scheduling</li>
                    <li>Drafts you still review before they go out</li>
                </ul>
            </Prose>
            <PageH2>What not to paste into a consumer chatbot</PageH2>
            <Prose>
                <p>
                    Private client detail, health information, and anything you would not put on a postcard. If you are
                    unsure, leave it out and ask on the interview. More on the{' '}
                    <Link to="/insights/ai-privacy-and-your-data" className="text-amber-500 hover:text-white">
                        privacy overview
                    </Link>
                    .
                </p>
                <p>
                    When you want a written plan, not just a tool tip, start with the free interview, then the paid
                    audit. See{' '}
                    <Link to="/coaches" className="text-amber-500 hover:text-white">
                        AI consulting for coaches
                    </Link>
                    .
                </p>
            </Prose>
        </InsightShell>
    );
}

export function InsightExecutiveCoaches() {
    return (
        <InsightShell path="/insights/ai-for-executive-coaches">
            <Prose>
                <p>
                    Executive coaching lives on trust and judgment. AI is useful around the work, session prep, notes,
                    and follow-up, not as a stand-in for the conversation.
                </p>
            </Prose>
            <PageH2>Practical uses</PageH2>
            <Prose>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Session prep outlines from material you already control</li>
                    <li>Notes and follow-up drafts you approve</li>
                    <li>Admin that sits between sessions</li>
                </ul>
                <p>
                    Keep confidential client material out of consumer prompts. Same offer as the rest of the site: free
                    interview, then a paid audit if it is a fit. Details on{' '}
                    <Link to="/coaches" className="text-amber-500 hover:text-white">
                        /coaches
                    </Link>
                    .
                </p>
            </Prose>
        </InsightShell>
    );
}

export function InsightChatgpt() {
    return (
        <InsightShell path="/insights/chatgpt-for-coaches">
            <Prose>
                <p>
                    ChatGPT can help with drafts, prep, and structure. It is not a supervision session and it is not a
                    filing cabinet for client files. Here is a simple starting point.
                </p>
            </Prose>
            <PageH2>Useful starting points</PageH2>
            <Prose>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Drafting a session outline from a topic you already chose</li>
                    <li>Turning rough notes into a cleaner recap you still edit</li>
                    <li>Brainstorming content ideas without pasting client names</li>
                </ul>
            </Prose>
            <PageH2>Keep this off the prompt</PageH2>
            <Prose>
                <p>
                    Names, health details, payment information, and anything covered by a confidentiality agreement.
                    Read the{' '}
                    <Link to="/insights/ai-privacy-and-your-data" className="text-amber-500 hover:text-white">
                        privacy and data guide
                    </Link>{' '}
                    for the broader picture. When 1:1 help is the next step, book the interview from{' '}
                    <Link to="/coaches" className="text-amber-500 hover:text-white">
                        /coaches
                    </Link>
                    .
                </p>
            </Prose>
        </InsightShell>
    );
}

export function InsightCoachVsConsultant() {
    return (
        <InsightShell path="/insights/ai-coach-vs-consultant">
            <Prose>
                <p>
                    These three things get mixed up in search results. An AI coaching tool is software. An AI consultant
                    (the way I work) is a person who helps you decide what to put in place and, if you want, helps you
                    set it up. An agency is usually a team selling a broader build. You may need one of these, not all
                    three.
                </p>
            </Prose>
            <PageH2>A fair split</PageH2>
            <Prose>
                <ul className="list-disc pl-5 space-y-3">
                    <li>
                        <strong className="text-white">AI coaching tool:</strong> software that prompts, tracks, or
                        coaches inside an app. Useful when the product itself is the point.
                    </li>
                    <li>
                        <strong className="text-white">AI consultant (1:1):</strong> a person who diagnoses your workflow,
                        writes a plan, and can help implement. That is how I work under CoreFix.
                    </li>
                    <li>
                        <strong className="text-white">Agency:</strong> a team that usually sells a larger build, with
                        more hands and a different price shape.
                    </li>
                </ul>
                <p>
                    I am for coaches and small business owners who want 1:1 help, remotely, without hiring a developer.
                    If that fits, start with the free interview on{' '}
                    <Link to="/coaches" className="text-amber-500 hover:text-white">
                        /coaches
                    </Link>{' '}
                    or{' '}
                    <Link to="/services" className="text-amber-500 hover:text-white">
                        /services
                    </Link>
                    .
                </p>
            </Prose>
        </InsightShell>
    );
}
