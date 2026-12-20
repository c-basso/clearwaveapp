// Site facts for website-deploy (see website-deploy/README.md). Texts live in build/<lang>.json,
// guides in build/guides/[<lang>/]<slug>.json, FAQ answers in build/faq/[<lang>/]<slug>.json.
// Keep app facts in sync with the App Store listing — see /app.md.
const SITE_URL = 'https://clearwaveapp.com/';
const DEFAULT_LANGUAGE = 'en';
const LANGUAGES = [DEFAULT_LANGUAGE, 'ru', 'es', 'fr', 'de', 'it', 'pt', 'tr', 'hi'];

const URLS = LANGUAGES.map((code) => ({
    code,
    hreflang: code,
    url: code === DEFAULT_LANGUAGE ? SITE_URL : `${SITE_URL}${code}/`
}));

const APP_ID = '6742754087';
const APP_STORE_URL = `https://apps.apple.com/app/id${APP_ID}`;
const DEVELOPER = 'Vladimir Ivakhnenko';
const ICON_512 = `${SITE_URL}assets/appstore/app-icon-512.webp`;

// Values every template can print as {{meta.<name>}}.
const SHARED_SITE_META = {
    app_id: APP_ID,
    author: DEVELOPER,
    review_text: 'My phone had water in it and it got it out thx so much to the ppl who made this app'
};

const FOOTER_PRIVACY_URL = '/privacy.html';
const FOOTER_TERMS_URL = '/terms.html';

const SOFTWARE_APPLICATION_AGGREGATE_RATING = { '@type': 'AggregateRating', ratingValue: '3.9', ratingCount: '10', bestRating: '5', worstRating: '1' };

// Pages say "last updated" from this date until their content changes (build/content-dates.json).
const SITE_CONTENT_UPDATED_ISO = '2026-10-20';

// JSON-LD shared by every language.
const STRUCTURED_DATA = {
    organization: {
        '@type': 'Organization',
        '@id': `${SITE_URL}#org`,
        name: 'Clear Wave',
        url: SITE_URL,
        logo: ICON_512,
        founder: { '@type': 'Person', name: DEVELOPER },
        foundingDate: '2025',
        sameAs: [APP_STORE_URL]
    },
    software_application: {
        applicationCategory: 'MusicApplication',
        operatingSystem: 'iOS 17.1+',
        softwareVersion: '1.4.2',
        fileSize: '27.1 MB',
        installUrl: APP_STORE_URL,
        image: ICON_512,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
        author: { '@type': 'Person', name: DEVELOPER }
    },
    howto: { totalTime: 'PT2M', image: `${SITE_URL}assets/appstore/screenshot-2-clear-780.webp` }
};

// JSON-LD types each page kind must carry (website-deploy validate).
const EXPECTED_JSON_LD_TYPES = ['MobileApplication', 'Organization', 'WebSite', 'HowTo', 'FAQPage', 'BreadcrumbList'];
const EXPECTED_GUIDE_JSON_LD_TYPES = ['Article', 'HowTo', 'FAQPage', 'BreadcrumbList'];
const EXPECTED_GUIDES_HUB_JSON_LD_TYPES = ['CollectionPage', 'ItemList', 'BreadcrumbList'];

// Extra URLs to submit on top of the generated pages (website-deploy index:now / index:google).
const ADDITIONAL_URLS = [];

const INDEX_NOW_KEY = 'z7BMReLA4rvU1k7B6l5hbN6w';

module.exports = {
    SITE_URL,
    DEFAULT_LANGUAGE,
    LANGUAGES,
    URLS,
    APP_ID,
    APP_STORE_URL,
    SHARED_SITE_META,
    FOOTER_PRIVACY_URL,
    FOOTER_TERMS_URL,
    SOFTWARE_APPLICATION_AGGREGATE_RATING,
    SITE_CONTENT_UPDATED_ISO,
    STRUCTURED_DATA,
    EXPECTED_JSON_LD_TYPES,
    EXPECTED_GUIDE_JSON_LD_TYPES,
    EXPECTED_GUIDES_HUB_JSON_LD_TYPES,
    ADDITIONAL_URLS,
    INDEX_NOW_KEY
};
