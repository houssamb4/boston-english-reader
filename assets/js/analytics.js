/* Analytics: Google Analytics (gtag) + Meta Pixel, plus CTA click tracking.
 * Loaded from index.html. The lesson slug is read from <body data-lesson="...">.
 */
(() => {
    const lesson = document.body.dataset.lesson || '';
    const signupUrl = document.body.dataset.signupUrl || '';
    const measurementId = 'G-23FRSJFFW6';
    const pixelId = '914418480488270';

    function loadScript(src) {
        const script = document.createElement('script');
        script.async = true;
        script.src = src;
        document.head.appendChild(script);
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', measurementId);
    loadScript('https://www.googletagmanager.com/gtag/js?id=' + measurementId);

    if (!window.fbq) {
        const fbq = window.fbq = function () {
            if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
            else fbq.queue.push(arguments);
        };
        window._fbq = window._fbq || fbq;
        fbq.push = fbq;
        fbq.loaded = true;
        fbq.version = '2.0';
        fbq.queue = [];
        loadScript('https://connect.facebook.net/en_US/fbevents.js');
    }
    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');

    // The first slide moves the intro links into its iframe. Direct listeners move with them.
    function track(link, name, placement) {
        link?.addEventListener('click', () => {
            const params = {
                cta_name: name,
                cta_placement: placement,
                page_type: lesson ? 'free_lesson' : 'teaching_material',
            };
            if (lesson) params.lesson_slug = lesson;
            window.gtag('event', 'cta_click', { ...params, send_to: measurementId });
            window.fbq('trackCustom', 'CTAClick', params);
        });
    }

    if (lesson) {
        document.querySelectorAll('a[data-lesson-cta]').forEach(link => {
            track(link, link.dataset.lessonCta, link.closest('header') ? 'header' : 'intro');
        });
    } else {
        document.querySelectorAll('header nav a').forEach(link => {
            if (link.href === signupUrl) track(link, 'school_signup', 'navigation');
        });
        track(document.querySelector('#teacher-introduction a[data-cta]'), 'school_signup', 'hero');
        track(document.querySelector('#teacher-plans ~ a[data-cta]'), 'school_signup', 'pricing');
        track(document.querySelector('#speaking-practice a[data-cta]'), 'school_signup', 'speaking_practice');
    }
})();
