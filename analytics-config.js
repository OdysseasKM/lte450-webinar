/* NetTech webinar analytics: configure per webinar; enable only after privacy review. */
window.NETTECH_ANALYTICS_CONFIG = {
    // Track only the production Netlify site; previews/local development stay excluded.
    enabled: window.location.hostname === 'teal-fenglisu-5803fd.netlify.app',
    projectToken: 'phc_vzhXvqiQEnrGK2TAhmhh8WiASsjf76d5BB5wNQdnf48b', // Public project token (phc_...), not a personal API key.
    apiHost: 'https://eu.i.posthog.com',
    webinarId: 'lte450_part1',
    coreSlides: 37 // Slides 38-45 are the optional appendix.
};
