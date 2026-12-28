// First visit in this tab. Keep only fixed labels and site routes, never visitor IDs or full URLs.
(() => {
    const key = 'pe.enquiry.source.v1';
    const pages = new Set([
        '/', '/about', '/contact', '/faq', '/portfolio', '/product', '/products', '/services',
        '/privacy', '/privasi', '/insights', '/panduan',
        '/corporate-events-kota-kinabalu', '/exhibition-booth-contractor-kota-kinabalu',
        '/led-screen-rental-sabah', '/project-maxis', '/project-maxis-2025',
        '/project-playground', '/project-risda-2026', '/exhibition-booth-cost-sabah',
        '/event-management-company-kota-kinabalu', '/led-screen-rental-kota-kinabalu',
        '/shell-scheme-vs-custom-booth', '/product-launch-sabah', '/roadshow-planning-sabah',
        '/booth-standard-atau-tempahan-khas', '/kos-booth-pameran-sabah', '/panduan-jerayawara-sabah',
        '/pelancaran-produk-sabah', '/pilih-pengurus-acara-kota-kinabalu', '/sewa-skrin-led-kota-kinabalu',
        '/share/kitkat', '/share/market', '/share/hla', '/share/cortina-watch', '/share/micf-2025',
        '/share/jelajah-sme-2026', '/share/maxis-christmas-2026', '/share/playground-christmas-tree'
    ]);
    function page(path) {
        const route = path.replace(/^\/view-[\w-]+\//, '/').replace(/\/$/, '').replace(/\.html$/, '');
        if (!route || route === '/index') return '/';
        return pages.has(route) ? route : 'Unknown';
    }

    // Channel, accepted campaign tags and recognised referring domains.
    const channels = [
        ['Google', ['google', 'google_maps'], ['google.com', 'google.com.my', 'google.com.sg', 'google.co.uk']],
        ['Google Ads', ['googleads', 'google_ads', 'adwords'], ['googleadservices.com']],
        ['Facebook', ['facebook', 'fb'], ['facebook.com', 'fb.com']],
        ['Instagram', ['instagram', 'ig'], ['instagram.com']],
        ['Meta', ['meta'], []],
        ['WhatsApp', ['whatsapp', 'wa'], ['wa.me', 'whatsapp.com']],
        ['Bing', ['bing'], ['bing.com']],
        ['Microsoft Ads', ['bingads', 'bing_ads', 'microsoft_ads'], []],
        ['LinkedIn', ['linkedin'], ['linkedin.com', 'lnkd.in']],
        ['TikTok', ['tiktok'], ['tiktok.com']],
        ['YouTube', ['youtube'], ['youtube.com', 'youtu.be']],
        ['Email', ['email', 'newsletter'], []]
    ];
    const sources = new Set(['Other', 'Direct / unknown', ...channels.map(row => row[0])]);
    let referrer;
    if (document.referrer) {
        try { referrer = new URL(document.referrer); } catch { /* No usable referrer. */ }
    }
    const internal = referrer?.origin === location.origin;
    function channel() {
        const query = new URLSearchParams(location.search);
        const tag = query.get('utm_source')?.trim().toLowerCase();
        const paid = /^(cpc|ppc|paid_search)$/i.test(query.get('utm_medium'));
        if (['gclid', 'gbraid', 'wbraid'].some(name => query.get(name)) || (tag === 'google' && paid)) return 'Google Ads';
        if (query.get('msclkid') || (tag === 'bing' && paid)) return 'Microsoft Ads';
        const campaign = channels.find(([, tags]) => tags.includes(tag));
        if (campaign) return campaign[0];
        const host = !internal && referrer?.hostname;
        if (host) {
            const referral = channels.find(([, , domains]) => domains.some(d => host === d || host.endsWith('.' + d)));
            if (referral) return referral[0];
        }
        if (query.get('fbclid')) return 'Meta';
        return tag || host ? 'Other' : 'Direct / unknown';
    }

    let saved;
    try { saved = JSON.parse(window.sessionStorage.getItem(key)); } catch { /* Blocked or invalid. */ }
    const current = page(location.pathname);
    const valid = sources.has(saved?.source) && (pages.has(saved.landing_page) || saved.landing_page === 'Unknown');
    const first = valid ? {source: saved.source, landing_page: saved.landing_page}
        : {source: channel(), landing_page: current};
    const previous = internal ? page(referrer.pathname) : null;
    const handoff = route => pages.has(route) && route !== '/contact';
    const from = handoff(previous) ? previous : valid && saved.enquiry_from;
    if (handoff(from)) first.enquiry_from = from;
    window.quoteAttribution = () => ({...first});

    function remember() {
        const state = handoff(current) ? {...first, enquiry_from: current} : first;
        try { window.sessionStorage.setItem(key, JSON.stringify(state)); } catch { /* Current page still works. */ }
    }
    remember();
    window.addEventListener('pageshow', event => { if (event.persisted) remember(); });
})();
