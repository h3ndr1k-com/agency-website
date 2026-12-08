/** Per-route SEO + JSON-LD. Canonicals always use www (apex redirects separately). */
export const SITE = 'https://www.corefix.app';
export const OG_IMAGE = `${SITE}/og-image.png`;
export const CAL_URL = 'https://cal.com/corefix.ai/30min';
export const CTA_LABEL = 'Book a discovery call';
/** Post-quiz CTA on /ai-ready only. Same Cal.com URL as CTA_LABEL. */
export const AI_READY_REVIEW_CTA_LABEL = 'Book your free AI readiness review';
/** Secondary above-the-fold action: same button weight as CTA_LABEL. */
export const QUIZ_CTA_LABEL = 'AI readiness quiz';
export const EMAIL = 'hendrik@corefix.app';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/hendrikcorefix/';
/** YouTube channel for the footer. Leave empty to hide the link. */
export const YOUTUBE_URL = '';

/** Publish date for this build (America/Toronto calendar day). Used for sitemap lastmod and article dates. */
export const PUBLISH_DATE = '2026-11-29';

export const PRIMARY_NAV = [
    ['Work with me', '/services'],
    ['AI Readiness', '/ai-ready'],
    ['About', '/about'],
];

export const FOOTER_NAV = [
    ['Work with me', '/services'],
    ['AI Readiness', '/ai-ready'],
    ['Guides', '/insights'],
    ['Resources', '/resources'],
    ['About', '/about'],
];

/** Offer ladder. No prices on the site right now. */
export const OFFER_STEPS = [
    {
        num: '01',
        title: 'Discovery call',
        desc: 'I listen to how the business runs and point at one or two places AI can help.',
        details: [
            'How work actually moves today',
            'Where time and follow-up get stuck',
            'Whether I am the right fit',
            'What a useful next step would look like',
        ],
    },
    {
        num: '02',
        title: 'AI audit',
        desc: 'A written plan of what to do, what not to do, and what setup would involve.',
        details: [
            'What is worth automating',
            'What to leave alone',
            'Tools I would and would not use',
            'A clear written plan you can keep',
        ],
    },
    {
        num: '03',
        title: 'Setup',
        desc: 'I build the first system with you.',
        details: [
            'One system you can explain',
            'Wired into how you already work',
            'Handover so you are not stuck',
            'No drop-and-disappear install',
        ],
    },
    {
        num: '04',
        title: 'Monthly maintenance',
        desc: 'I keep it working and adjust.',
        details: [
            'What is working',
            'What needs a fix',
            'The next small improvement',
            'A regular check-in, not a Slack black hole',
        ],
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
            'How to think about AI consulting cost, and how CoreFix scopes discovery, audit, setup and monthly maintenance. Prices are not published on this site yet.',
        h1: 'What an AI consultant costs',
        blurb: 'How I scope the work, and the questions I would ask any other consultant. No published prices yet.',
        datePublished: PUBLISH_DATE,
        dateModified: PUBLISH_DATE,
    },
];

/**
 * Free giveaways linked from videos. listed: false keeps one off /resources and out of search
 * (reachable only by its link); flip to true when it should join the public library.
 */
export const RESOURCES = [
    {
        path: '/resources/ai-rules',
        title: '3 AI Rules for Your Team (Free Template) | CoreFix',
        listTitle: '3 AI rules for your team',
        description:
            'Free one-page AI rules for teams using ChatGPT, Claude or Gemini. Fill in three blanks and copy instructions that stop leaked customer data and unapproved promises.',
        h1: '3 AI rules for your team',
        blurb: 'One page of instructions for ChatGPT, Claude or Gemini: what can go in, which jobs AI does, and who checks it.',
        kind: 'Template',
        datePublished: '2026-12-08',
        listed: true,
    },
];

export const HOME_FAQS = [
    {
        q: 'Who is this for?',
        a: 'Owners and leadership teams of established businesses above 500k a year in annual revenue, with a team, in the US and English-speaking Canada.',
    },
    {
        q: 'What happens on a discovery call?',
        a: 'We talk about how the business runs today. I tell you whether AI is likely to help, and whether I am the right person. You can stop there.',
    },
    {
        q: 'What is the offer after the call?',
        a: 'Discovery call, then an AI audit, then optional setup and monthly maintenance. Prices are not published on this site yet. Scope and fee are confirmed before any paid work.',
    },
    {
        q: 'Do you work with clients in the US and Canada?',
        a: 'Yes. The work is remote. No street address and no phone are published. Booking is through the discovery call link.',
    },
];

export const SERVICES_FAQS = [
    {
        q: 'What happens on a discovery call?',
        a: 'We talk about how the business runs today. I tell you whether AI is likely to help, and whether I am the right person. Book it with the button on this page: Book a discovery call.',
    },
    {
        q: 'Who is this for?',
        a: 'Owners and leadership teams of established businesses above 500k a year in annual revenue, with a team, in the US and English-speaking Canada.',
    },
    {
        q: 'Is the audit worth it if I only want a tool recommended?',
        a: 'Yes, if you want a written plan. If you only want a five-minute tool name, the discovery call may already be enough, and you can stop there.',
    },
    {
        q: 'Where are the prices?',
        a: 'Not on this site right now. Scope and fee are confirmed before any paid work. I will not invent a number on the page.',
    },
];

export const ROUTES = {
    '/': {
        path: '/',
        title: 'AI Growth Architect for Established Businesses | CoreFix',
        description:
            'AI consulting for established businesses above 500k a year in the US and English-speaking Canada. Start with a discovery call, then an AI audit if it fits.',
        h1: 'Is your business AI-ready?',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/services': {
        path: '/services',
        title: 'How I Work: Discovery Call to Monthly Maintenance | CoreFix',
        description:
            'Discovery call, AI audit, setup and monthly maintenance. 1:1 consulting for established firms above 500k a year. Prices are confirmed before paid work.',
        h1: 'From a discovery call to a plan you can actually use',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/about': {
        path: '/about',
        title: 'About Hendrik Kaiser, AI growth architect, YouTube educator, speaker | CoreFix',
        description:
            'AI growth architect, YouTube educator, and speaker in Montreal. I help established businesses automate the busywork that eats their week.',
        h1: 'I am Hendrik Kaiser',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/ai-ready': {
        path: '/ai-ready',
        title: 'Manufacturer AI Readiness Scorecard | CoreFix',
        description:
            'Manufacturer AI Readiness Scorecard for established shops. Email report on quoting, rework, and busywork. Book your free AI readiness review.',
        h1: 'Manufacturer AI Readiness Scorecard',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/insights': {
        path: '/insights',
        title: 'Guides on AI Consulting | CoreFix',
        description:
            'Practical guides on AI consulting, privacy, and cost, for owners and leadership teams getting AI working without hiring a developer.',
        h1: 'Guides',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/resources': {
        path: '/resources',
        title: 'Free AI Resources for Business Owners | CoreFix',
        description:
            'Free templates and tools from my videos: copy-ready AI instructions, checklists and rules you can hand to your team.',
        h1: 'Resources',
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

for (const r of RESOURCES) {
    ROUTES[r.path] = {
        path: r.path,
        title: r.title,
        description: r.description,
        h1: r.h1,
        ogType: 'article',
        ogImage: OG_IMAGE,
        datePublished: r.datePublished,
        dateModified: r.datePublished,
        noindex: !r.listed,
    };
}

/** Indexable public paths for prerender and sitemap (excludes noindex and 404). */
export const INDEXABLE_PATHS = Object.keys(ROUTES).filter((p) => {
    const meta = ROUTES[p];
    return p !== '/404' && !meta.noindex;
});

export const PRERENDER_PATHS = [
    ...INDEXABLE_PATHS,
    ...RESOURCES.filter((r) => !r.listed).map((r) => r.path),
    '/privacy',
    '/terms',
    '/404',
];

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
        description:
            '1:1 AI consulting for owners and leadership teams of established businesses above 500k a year in annual revenue.',
        founder: {
            '@type': 'Person',
            name: 'Hendrik Kaiser',
            '@id': `${SITE}/about#person`,
        },
        audience: {
            '@type': 'BusinessAudience',
            audienceType:
                'Owners and leadership teams of established businesses above 500k a year in annual revenue',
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
        jobTitle: 'AI growth architect, YouTube educator, speaker',
        homeLocation: {
            '@type': 'Place',
            name: 'Montreal',
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Montreal',
                addressCountry: 'CA',
            },
        },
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
        .replace(/\$[\d,]+/g, '')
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
        return [...base, websiteJsonLd(), personJsonLd(), webPageJsonLd('/'), faqPageJsonLd(HOME_FAQS)];
    }

    if (path === '/about') {
        return [...base, personJsonLd(), webPageJsonLd('/about', 'AboutPage')];
    }

    if (path === '/services') {
        return [...base, personJsonLd(), webPageJsonLd('/services'), faqPageJsonLd(SERVICES_FAQS)];
    }

    if (path === '/insights' || path === '/ai-ready') {
        return [...base, personJsonLd(), webPageJsonLd(path)];
    }

    if (path.startsWith('/insights/')) {
        return [...base, personJsonLd(), articleJsonLd(path)];
    }

    return base;
}
