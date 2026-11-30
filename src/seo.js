/** Per-route SEO + JSON-LD. Canonicals always use www (apex redirects separately). */
export const SITE = 'https://www.corefix.app';
export const OG_IMAGE = `${SITE}/og-image.png`;
export const CAL_URL = 'https://cal.com/corefix.ai/30min';
export const CTA_LABEL = 'Book your free 30-min AI interview';
export const EMAIL = 'hendrik@corefix.app';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/hendrikcorefix/';
/** YouTube channel for the footer. Leave empty to hide the link. */
export const YOUTUBE_URL = '';

/** Publish date for this build (America/Toronto calendar day). Used for sitemap lastmod and article dates. */
export const PUBLISH_DATE = '2026-11-29';

export const SETUP_PRICE = '{{SETUP_PRICE}}';
export const MONTHLY_PRICE = '{{MONTHLY_PRICE}}';
export const AUDIT_PRICE_VISIBLE = 'CA$2,500 (TENTATIVE)';

export const PRIMARY_NAV = [
    ['Work with me', '/services'],
    ['Coaches', '/coaches'],
    ['Small business', '/small-business'],
    ['Pricing', '/pricing'],
    ['Guides', '/insights'],
    ['About', '/about'],
];

export const FOOTER_NAV = [
    ['Work with me', '/services'],
    ['Coaches', '/coaches'],
    ['Small business', '/small-business'],
    ['Pricing', '/pricing'],
    ['Guides', '/insights'],
    ['About', '/about'],
];

export const OFFER_STEPS = [
    {
        num: '01',
        title: 'Free 30-minute AI interview',
        price: 'Free',
        desc: 'I listen to how you work and point at one or two places AI can help.',
    },
    {
        num: '02',
        title: 'Paid audit',
        price: `Starting at ${AUDIT_PRICE_VISIBLE}`,
        desc: 'A written plan of what to do, what not to do, and what it would take.',
    },
    {
        num: '03',
        title: 'Setup',
        price: SETUP_PRICE,
        desc: 'I build the first system with you.',
    },
    {
        num: '04',
        title: 'Monthly check-in',
        price: MONTHLY_PRICE,
        desc: 'I keep it working and adjust.',
    },
];

export const INSIGHTS = [
    {
        path: '/insights/ai-privacy-and-your-data',
        title: 'AI, Privacy and Your Data in the US and Canada | CoreFix',
        listTitle: 'AI, privacy and your data',
        description:
            'A plain-English overview of PIPEDA, AIDA, key US state dates, and the EU high-risk timetable. Not legal advice. Last reviewed 29 Nov 2026.',
        h1: 'AI, privacy and your data, in plain English',
        blurb: 'PIPEDA, AIDA, a Colorado date, and the EU high-risk timetable, in plain English. Not legal advice.',
        datePublished: PUBLISH_DATE,
        dateModified: PUBLISH_DATE,
    },
    {
        path: '/insights/ai-consultant-cost',
        title: 'What an AI Consultant Costs in the US and Canada | CoreFix',
        listTitle: 'What an AI consultant costs',
        description:
            'What an AI consultant can cost, and how CoreFix prices a free interview, a paid audit starting at CA$2,500 (TENTATIVE), setup and a monthly plan, in CAD.',
        h1: 'What an AI consultant costs',
        blurb: 'How I price the work in CAD, and the questions I would ask any other consultant.',
        datePublished: PUBLISH_DATE,
        dateModified: PUBLISH_DATE,
    },
    {
        path: '/insights/ai-for-life-coaches',
        title: 'AI for Life Coaches | CoreFix',
        listTitle: 'AI for life coaches',
        description:
            'How life coaches can use AI for notes, follow-up and admin, without replacing the coaching itself. 1:1 consulting from a solo AI Growth Architect.',
        h1: 'AI for life coaches',
        blurb: 'Notes, follow-up, and admin for life coaches, without pretending AI is the coach.',
        datePublished: PUBLISH_DATE,
        dateModified: PUBLISH_DATE,
    },
    {
        path: '/insights/ai-for-executive-coaches',
        title: 'AI for Executive Coaches | CoreFix',
        listTitle: 'AI for executive coaches',
        description:
            'How executive coaches can use AI for session prep, notes and follow-up, while keeping the coaching relationship human. 1:1 consulting, delivered remotely.',
        h1: 'AI for executive coaches',
        blurb: 'Session prep, notes, and follow-up around executive coaching, not instead of it.',
        datePublished: PUBLISH_DATE,
        dateModified: PUBLISH_DATE,
    },
    {
        path: '/insights/chatgpt-for-coaches',
        title: 'ChatGPT for Coaches: A Practical Start | CoreFix',
        listTitle: 'ChatGPT for coaches',
        description:
            'A practical way for coaches to start with ChatGPT: what it is useful for, what to keep off it, and when 1:1 consulting is a better next step.',
        h1: 'ChatGPT for coaches: a practical start',
        blurb: 'A simple starting point for drafts and prep, plus what to keep out of the prompt box.',
        datePublished: PUBLISH_DATE,
        dateModified: PUBLISH_DATE,
    },
    {
        path: '/insights/ai-coach-vs-consultant',
        title: 'AI Coach vs AI Consultant vs Agency | CoreFix',
        listTitle: 'AI coach vs consultant vs agency',
        description:
            'The difference between an AI coaching tool, a 1:1 AI consultant, and an agency, so you can choose the kind of help you actually need.',
        h1: 'AI coach, AI consultant, or agency?',
        blurb: 'Software, a 1:1 person, or a team: pick the kind of help you actually need.',
        datePublished: PUBLISH_DATE,
        dateModified: PUBLISH_DATE,
    },
];

export const SERVICES_FAQS = [
    {
        q: 'How long is the interview?',
        a: '30 minutes. Book it with the button on this page: Book your free 30-min AI interview.',
    },
    {
        q: 'Is the audit worth it if I only want a tool recommended?',
        a: 'Yes, if you want a written plan. If you only want a five-minute tool name, the free interview may already be enough, and you can stop there.',
    },
    {
        q: 'Do you work with clients in the US and Canada?',
        a: 'Yes. The work is remote. Prices are listed in CAD. US invoicing is confirmed on the call.',
    },
];

export const PRICING_FAQS = [
    {
        q: 'Why is the audit price not final yet?',
        a: 'Because I have not locked that number as final. I will not quietly change it on the page without a clear update.',
    },
    {
        q: 'Do you charge in US dollars?',
        a: 'Prices are listed in CAD. If you are in the US, invoicing is confirmed on the call. I am not going to put a converted USD number here that I have not set.',
    },
    {
        q: 'Is the interview really free?',
        a: 'Yes. It is 30 minutes. You can stop there.',
    },
];

export const ROUTES = {
    '/': {
        path: '/',
        title: 'AI Consulting for Coaches & Small Business | CoreFix',
        description:
            '1:1 AI consulting for coaches and small business owners in the US and Canada. Free 30-minute interview, then a paid audit starting at CA$2,500 (TENTATIVE).',
        h1: 'Get AI working in your business, without hiring a developer.',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/services': {
        path: '/services',
        title: 'How I Work: Free Interview to Monthly Plan | CoreFix',
        description:
            'Free 30-min AI interview, paid audit from CA$2,500 (TENTATIVE), then setup and a monthly plan. 1:1 consulting for coaches and small businesses.',
        h1: 'From a free AI interview to a plan you can actually use',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/coaches': {
        path: '/coaches',
        title: 'AI Consultant for Coaches | CoreFix',
        description:
            '1:1 AI consulting for coaches in the US and Canada. Book a free 30-minute interview to see where AI can help with admin, follow-up, and content.',
        h1: 'AI consulting for coaches, without turning you into a content machine',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/small-business': {
        path: '/small-business',
        title: 'AI Consulting for Small Businesses | CoreFix',
        description:
            '1:1 AI consulting for small business owners in the US and Canada. Book a free 30-minute interview, then a paid audit starting at CA$2,500 (TENTATIVE).',
        h1: 'AI consulting for small businesses that do not have a developer',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/pricing': {
        path: '/pricing',
        title: 'AI Consulting Prices (CAD) | CoreFix',
        description:
            'What CoreFix charges in CAD: a free 30-minute AI interview, a paid audit starting at CA$2,500 (TENTATIVE), then setup and a monthly plan.',
        h1: 'What I charge',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/about': {
        path: '/about',
        title: 'About Hendrik Kaiser, AI Growth Architect | CoreFix',
        description:
            "I'm Hendrik Kaiser, a solo AI Growth Architect. I help coaches and small business owners in the US and Canada get AI working, without hiring a developer.",
        h1: 'I am Hendrik Kaiser',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/ai-ready': {
        path: '/ai-ready',
        title: 'How AI Ready Is Your Business? | CoreFix',
        description:
            'A free AI readiness questionnaire for business owners. See scores by area, then decide if a free 30-minute AI interview is the right next step.',
        h1: 'How AI ready is your business?',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/insights': {
        path: '/insights',
        title: 'Guides on AI for Coaches and Small Business | CoreFix',
        description:
            'Practical guides on AI consulting, AI tools for coaches, and getting AI working in a small business, without hiring a developer.',
        h1: 'Guides',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/privacy': {
        path: '/privacy',
        title: 'Privacy Policy (DRAFT) | CoreFix',
        description:
            'Draft privacy policy for CoreFix. Not lawyer-reviewed. Contact hendrik@corefix.app with questions.',
        h1: 'Privacy Policy',
        ogType: 'website',
        ogImage: OG_IMAGE,
        noindex: true,
    },
    '/terms': {
        path: '/terms',
        title: 'Terms of Use (DRAFT) | CoreFix',
        description:
            'Draft terms of use for the CoreFix website and bookings. Not lawyer-reviewed. Contact hendrik@corefix.app with questions.',
        h1: 'Terms of Use',
        ogType: 'website',
        ogImage: OG_IMAGE,
        noindex: true,
    },
    '/404': {
        path: '/404',
        title: 'Page not found | CoreFix',
        description: 'That page does not exist on CoreFix.',
        h1: 'Page not found',
        ogType: 'website',
        ogImage: OG_IMAGE,
        noindex: true,
        canonicalPath: '/404',
    },
};

for (const article of INSIGHTS) {
    ROUTES[article.path] = {
        path: article.path,
        title: article.title,
        description: article.description,
        h1: article.h1,
        ogType: 'article',
        ogImage: OG_IMAGE,
        datePublished: article.datePublished,
        dateModified: article.dateModified,
    };
}

/** Indexable public paths for prerender and sitemap (excludes noindex and 404). */
export const INDEXABLE_PATHS = Object.keys(ROUTES).filter((p) => {
    const meta = ROUTES[p];
    return p !== '/404' && !meta.noindex;
});

export const PRERENDER_PATHS = [...INDEXABLE_PATHS, '/privacy', '/terms', '/404'];

export function canonicalFor(path) {
    if (path === '/' || path === '') return `${SITE}/`;
    const clean = path.endsWith('/') ? path.slice(0, -1) : path;
    return `${SITE}${clean}`;
}

export function ogImageFor(path) {
    const meta = ROUTES[path] || ROUTES['/'];
    return meta.ogImage || OG_IMAGE;
}

export function professionalServiceJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'CoreFix',
        url: SITE,
        email: EMAIL,
        founder: {
            '@type': 'Person',
            name: 'Hendrik Kaiser',
            '@id': `${SITE}/about#person`,
        },
        areaServed: [
            { '@type': 'Country', name: 'United States' },
            { '@type': 'Country', name: 'Canada' },
        ],
        availableLanguage: 'English',
    };
}

export function personJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': `${SITE}/about#person`,
        name: 'Hendrik Kaiser',
        jobTitle: 'AI Growth Architect',
        url: `${SITE}/about`,
        email: EMAIL,
        worksFor: {
            '@type': 'ProfessionalService',
            name: 'CoreFix',
            url: SITE,
        },
        sameAs: [LINKEDIN_URL],
    };
}

export function websiteJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'CoreFix',
        url: SITE,
        publisher: {
            '@type': 'ProfessionalService',
            name: 'CoreFix',
            url: SITE,
        },
    };
}

export function faqPageJsonLd(faqs) {
    // FAQ schema must match visible FAQ text verbatim. Do not run schemaSafeDescription here.
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a,
            },
        })),
    };
}

/** Schema copy must not include TENTATIVE, placeholders, or dollar prices. */
function schemaSafeDescription(text) {
    return String(text)
        .replace(/\s*starting at CA\$2,500 \(TENTATIVE\)\.?/gi, '')
        .replace(/\s*from CA\$2,500 \(TENTATIVE\)\.?/gi, '')
        .replace(/\s*a paid audit starting at CA\$2,500 \(TENTATIVE\),?/gi, 'a paid audit,')
        .replace(/\s*CA\$2,500 \(TENTATIVE\)/gi, '')
        .replace(/\bTENTATIVE\b/gi, 'not yet final')
        .replace(/\{\{SETUP_PRICE\}\}/g, '')
        .replace(/\{\{MONTHLY_PRICE\}\}/g, '')
        .replace(/CA\$[\d,]+/gi, '')
        .replace(/US\$[\d,]+/gi, '')
        .replace(/\s{2,}/g, ' ')
        .replace(/\s+,/g, ',')
        .replace(/,\s*\./g, '.')
        .trim();
}

export function webPageJsonLd(path, type = 'WebPage') {
    const meta = ROUTES[path];
    if (!meta) return null;
    return {
        '@context': 'https://schema.org',
        '@type': type,
        name: meta.title.replace(/\s*\(CAD\)/g, '').trim(),
        description: schemaSafeDescription(meta.description),
        url: canonicalFor(path),
        isPartOf: { '@type': 'WebSite', name: 'CoreFix', url: SITE },
        author: { '@id': `${SITE}/about#person` },
        inLanguage: 'en',
    };
}

export function articleJsonLd(path) {
    const meta = ROUTES[path];
    if (!meta) return null;
    return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: meta.h1,
        description: schemaSafeDescription(meta.description),
        url: canonicalFor(path),
        datePublished: meta.datePublished || PUBLISH_DATE,
        dateModified: meta.dateModified || PUBLISH_DATE,
        inLanguage: 'en',
        author: { '@id': `${SITE}/about#person` },
        publisher: {
            '@type': 'ProfessionalService',
            name: 'CoreFix',
            url: SITE,
        },
        mainEntityOfPage: canonicalFor(path),
    };
}

export function jsonLdForPath(path) {
    if (path === '/404' || path === '/privacy' || path === '/terms') return [];

    const base = [professionalServiceJsonLd()];

    if (path === '/') {
        return [...base, websiteJsonLd(), personJsonLd(), webPageJsonLd('/')];
    }

    if (path === '/about') {
        return [...base, personJsonLd(), webPageJsonLd('/about', 'AboutPage')];
    }

    if (path === '/services') {
        return [...base, personJsonLd(), webPageJsonLd('/services'), faqPageJsonLd(SERVICES_FAQS)];
    }

    if (path === '/pricing') {
        // Audit price is TENTATIVE in visible copy only. Do not put prices in JSON-LD.
        return [...base, personJsonLd(), webPageJsonLd('/pricing'), faqPageJsonLd(PRICING_FAQS)];
    }

    if (path === '/coaches' || path === '/small-business' || path === '/insights' || path === '/ai-ready') {
        return [...base, personJsonLd(), webPageJsonLd(path)];
    }

    if (path.startsWith('/insights/')) {
        return [...base, personJsonLd(), articleJsonLd(path)];
    }

    return base;
}
