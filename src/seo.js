/** Per-route SEO + JSON-LD. Canonicals always use www (apex redirects separately). */
export const SITE = 'https://www.corefix.app';
export const OG_IMAGE = `${SITE}/og-image.png`;
export const CAL_URL = 'https://cal.com/corefix.ai/30min';
/** Sitewide primary booking label. Href stays CAL_URL. */
export const CTA_LABEL = 'Book a 20 minute scope call';
/** Same booking action as CTA_LABEL. Kept so older imports still resolve. */
export const AI_READY_REVIEW_CTA_LABEL = CTA_LABEL;
/** Secondary path to the email scorecard. Not equal weight with CTA_LABEL. */
export const QUIZ_CTA_LABEL = 'AI readiness quiz';
export const EMAIL = 'hendrik@corefix.app';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/hendrikcorefix/';
/** YouTube channel for the footer. Leave empty to hide the link. */
export const YOUTUBE_URL = '';

/** Publish date for this build (America/Toronto calendar day). Used for sitemap lastmod and article dates. */
export const PUBLISH_DATE = '2026-11-29';

export const PRIMARY_NAV = [
    ['The audit', '/services'],
    ['AI Readiness', '/ai-ready'],
    ['About', '/about'],
];

export const FOOTER_NAV = [
    ['The audit', '/services'],
    ['AI Readiness', '/ai-ready'],
    ['Guides', '/insights'],
    ['About', '/about'],
];

/** How the paid audit runs. Implementation is not a step. */
export const OFFER_STEPS = [
    {
        num: '01',
        title: 'Interviews',
        desc: 'Hendrik interviews the owner and the key people who do the work.',
        details: [
            'How the work actually moves',
            'Who touches the spreadsheets',
            'Where follow-up and rework pile up',
            'What you wish would stop eating the week',
        ],
    },
    {
        num: '02',
        title: 'Map the leaks',
        desc: 'A map of where manual work and spreadsheets are leaking money.',
        details: [
            'The manual steps',
            'The spreadsheets that hold the process together',
            'The handoffs that stall',
            'What to leave alone',
        ],
    },
    {
        num: '03',
        title: 'Scorecard',
        desc: 'The cost of each problem, and the ROI of fixing it.',
        details: [
            'A cost for each problem',
            'The ROI of fixing it',
            'A written scorecard you keep',
            'No obligation to buy a build',
        ],
    },
];

/** Proof of builds. Not the offer. No invented results. */
export const PROOF_CASES = [
    {
        title: 'Realtors',
        desc: 'Speed to lead and voice agents for realtors. A build, not the audit.',
    },
    {
        title: 'Manufacturing',
        desc: 'AI tools built inside a real manufacturing operation.',
    },
    {
        title: 'Voice demo',
        desc: 'The voice agent on this site can book a call. It is an example, not the audit.',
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
            'The CoreFix AI Consulting Audit is $5,000 to $10,000. Implementation is scoped separately after the scorecard. No invented market averages.',
        h1: 'What an AI consultant costs',
        blurb: 'The published audit range, and the questions I would ask any other consultant.',
        datePublished: PUBLISH_DATE,
        dateModified: '2026-12-08',
    },
];

export const HOME_FAQS = [
    {
        q: 'Who is this for?',
        a: 'Manufacturers first. Also other established businesses. Owners and operations leaders, with a team, above 500k a year, in the US and English-speaking Canada.',
    },
    {
        q: 'What is the AI Consulting Audit?',
        a: 'Hendrik interviews the owner and the key people. He maps where manual work and spreadsheets leak money. You get a scorecard with the cost of each problem and the ROI of fixing it.',
    },
    {
        q: 'What does it cost?',
        a: '$5,000 to $10,000. The audit is paid. It stands on its own.',
    },
    {
        q: 'Is implementation included?',
        a: 'No. Automations, voice agents, and custom tools are optional. They are sold separately after the audit.',
    },
    {
        q: 'What is the 20 minute scope call?',
        a: 'A short call to see if the audit fits. You can stop there. Booking uses the same calendar link as the rest of the site.',
    },
];

export const SERVICES_FAQS = [
    {
        q: 'What happens on the scope call?',
        a: 'A 20 minute scope call to see if the audit fits. Book it with the button on this page: Book a 20 minute scope call. You can stop there.',
    },
    {
        q: 'Who is this for?',
        a: 'Manufacturers first. Also other established businesses. Owners and operations leaders, with a team, above 500k a year, in the US and English-speaking Canada.',
    },
    {
        q: 'Does the audit stand on its own?',
        a: 'Yes. You keep the scorecard. Automations, voice agents, and custom tools are optional and sold separately after the audit.',
    },
    {
        q: 'What does the audit cost?',
        a: '$5,000 to $10,000. That range is for the audit. Implementation is priced only if you ask for it, after the scorecard.',
    },
];

export const ROUTES = {
    '/': {
        path: '/',
        title: 'Paid AI Consulting Audit | CoreFix',
        description:
            'Paid AI Consulting Audit from $5,000 to $10,000. A scorecard of what manual work costs, and the ROI of fixing it. Book a 20 minute scope call.',
        h1: 'Find the leaks. Price the fix.',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/services': {
        path: '/services',
        title: 'AI Consulting Audit, $5,000 to $10,000 | CoreFix',
        description:
            'Interviews, a map of where manual work and spreadsheets leak money, and a scorecard with cost and ROI. Implementation is optional and sold separately.',
        h1: 'The AI Consulting Audit',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/about': {
        path: '/about',
        title: 'About Hendrik Kaiser and the AI Consulting Audit | CoreFix',
        description:
            'Hendrik Kaiser runs the CoreFix AI Consulting Audit for manufacturers and other established businesses. Based in Montreal.',
        h1: 'I am Hendrik Kaiser',
        ogType: 'website',
        ogImage: OG_IMAGE,
    },
    '/ai-ready': {
        path: '/ai-ready',
        title: 'Manufacturer AI Readiness Scorecard | CoreFix',
        description:
            'A short manufacturer readiness scorecard by email. It is not the paid AI Consulting Audit. The audit is booked separately.',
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
        description:
            'Paid AI Consulting Audit for manufacturers and other established businesses. Interviews, a leak map, and a scorecard with cost and ROI. $5,000 to $10,000. Implementation is optional and sold separately.',
        founder: {
            '@type': 'Person',
            name: 'Hendrik Kaiser',
            '@id': `${SITE}/about#person`,
        },
        audience: {
            '@type': 'BusinessAudience',
            audienceType:
                'Manufacturers first, and other established businesses above 500k a year',
        },
        areaServed: [
            { '@type': 'Country', name: 'United States' },
            { '@type': 'Country', name: 'Canada' },
        ],
        availableLanguage: 'English',
        makesOffer: {
            '@type': 'Offer',
            name: 'AI Consulting Audit',
            url: `${SITE}/services`,
            description:
                'Paid audit from $5,000 to $10,000. Scorecard with the cost of each problem and the ROI of fixing it. Implementation is optional and sold separately.',
        },
    };
}

export function personJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': `${SITE}/about#person`,
        name: 'Hendrik Kaiser',
        jobTitle: 'AI consultant, YouTube educator, speaker',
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

/** Strip unpublished tentative price phrases. The published audit range stays. */
function schemaSafeDescription(text) {
    return String(text)
        .replace(/\s*starting at CA\$2,500 \(TENTATIVE\)\.?/gi, '')
        .replace(/\s*from CA\$2,500 \(TENTATIVE\)\.?/gi, '')
        .replace(/\s*a paid audit starting at CA\$2,500 \(TENTATIVE\),?/gi, 'a paid audit,')
        .replace(/\s*CA\$2,500 \(TENTATIVE\)/gi, '')
        .replace(/\bTENTATIVE\b/gi, 'not yet final')
        .replace(/\{\{SETUP_PRICE\}\}/g, '')
        .replace(/\{\{MONTHLY_PRICE\}\}/g, '')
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
