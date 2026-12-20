// Build/deploy settings for website-deploy (see website-deploy/README.md).
// Pages come from the standard generator: templates and partials in build/, texts in build/<lang>.json,
// guides in build/guides/, FAQ answers in build/faq/ (a collection).
const { SITE_URL } = require('./build/constants');

module.exports = {
    build: {
        site: require('./build/constants'),
        siteName: 'Clear Wave – Speaker Fix & Water Eject',
        ogLogo: `${SITE_URL}assets/appstore/app-icon-512.webp`,
        styleCss: 'assets/site.css',
        author: { name: 'Vladimir Ivakhnenko' },
        // Screenshots of the App Store listing: assets/appstore/<lang>/ where a language has its own.
        localizedScreenshots: 'assets/appstore',
        previewDimensionsFromFile: true,
        ogLocaleByLanguage: { pt: 'pt_BR' },
        // Guide and FAQ pages link to their own versions in the other languages (footer language switcher).
        guideLanguageLinks: true,
        // The footer lists every guide.
        footerGuideCount: 100,
        // llms.txt and site.webmanifest are written by hand.
        llms: false,
        webManifest: false,
        // FAQ answers: /faq/<slug>/ per language, the FAQ hub, and the questions on the home page.
        collections: [{ name: 'faq', schema: 'faqpage', homeFaq: true }]
    }
};
