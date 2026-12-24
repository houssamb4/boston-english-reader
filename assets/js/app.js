(() => {
    const wrapper = document.getElementById('slides-wrapper');
    if (!wrapper) return;

    const slidesData = window.LESSON_SLIDES || [];

    // Absolute URL of the shared dialogue player, so slides that declare a
    // <base href="..."> still load it (relative srcs would be rewritten).
    const ttsScriptUrl = new URL('assets/js/tts.js', window.location.href).href;

    // Sidebar titles, one per slide (keep in sync with slides-data.js).
    const SLIDE_TITLES = [
        'Restaurant Complaints',
        'Warm-Up Revision Activity',
        'Restaurant Complaints',
        'New Vocabulary 1',
        'Watch again & do the quiz',
        'Match the words',
        'Restaurant Problems',
        'Undercooked Steak Surprise',
        'New Vocabulary 2',
        'Apologies in a Restaurant',
        'Put the words in the correct order',
        'Write a complaint email',
        'What have you learnt today?',
        'Wrap-Up',
    ];

    const slideEls = slidesData.map((content, i) => {
        const slide = document.createElement('div');
        slide.className = 'slide' + (i === 0 ? ' active' : ' next');
        slide.innerHTML =
            '<div class="flex h-full min-h-0 w-full items-center justify-center">' +
            '<div class="slide-stage">' +
            '<iframe title="Lesson slide" scrolling="auto"></iframe>' +
            '<canvas class="annotation-layer" aria-label="Slide annotations"></canvas>' +
            '</div></div>';
        const iframe = slide.querySelector('iframe');
        // Inject the shared dialogue audio player into every slide so that
        // buttons with class="tts-play" work inside the srcdoc iframe.
        const ttsCss =
            '<style>' +
            '.tts-play{display:inline-flex;align-items:center;gap:.55rem;margin-top:1rem;padding:.7rem 1.15rem;' +
            'border:0;border-radius:9999px;cursor:pointer;font-size:.95rem;font-weight:800;color:#fff;' +
            'background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);' +
            'box-shadow:0 12px 26px -12px rgba(79,70,229,.7);transition:transform .15s,box-shadow .15s;}' +
            '.tts-play:hover{transform:translateY(-1px);box-shadow:0 16px 30px -12px rgba(79,70,229,.8);}' +
            '.tts-play:active{transform:translateY(0);}' +
            '.tts-play svg{width:1.15rem;height:1.15rem;}' +
            '.tts-play.playing{background:linear-gradient(135deg,#ef4444,#dc2626);}' +
            '.tts-play .tts-ico-stop{display:none;}' +
            '.tts-play.playing .tts-ico-play{display:none;}' +
            '.tts-play.playing .tts-ico-stop{display:inline;}' +
            '</style>';
        const withTts = content.indexOf('assets/js/tts.js') === -1
            ? content.replace(/<\/body>/i,
                ttsCss +
                '<script>(function(){try{var u=window.parent.location.href.split(/[?#]/)[0];window.__TTS_BASE__=u.replace(/[^\\/]*$/,"");}catch(e){window.__TTS_BASE__="";}})();<\/script>' +
                '<script src="' + ttsScriptUrl + '"><\/script></body>')
            : content;
        iframe.setAttribute('srcdoc', withTts);
        wrapper.appendChild(slide);
        return slide;
    });

    const sidebarList = document.getElementById('sidebar-list');
    const thumbs = [];
    if (sidebarList) {
        sidebarList.innerHTML = '';
        SLIDE_TITLES.forEach((title, i) => {
            const num = String(i + 1).padStart(2, '0');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'sidebar-thumb flex items-center gap-4 p-3 rounded-2xl group border border-transparent active:scale-95';
            btn.setAttribute('aria-label', `Slide ${i + 1}: ${title}`);
            btn.setAttribute('aria-current', i === 0 ? 'step' : 'false');
            btn.innerHTML =
                `<div class="thumb-number w-8 h-8 min-w-8 rounded-lg bg-slate-50 border border-[var(--border-ui)] flex items-center justify-center text-[10px] font-black group-hover:border-brand text-[var(--text-primary)]">${num}</div>` +
                '<div class="sidebar-slide-copy overflow-hidden">' +
                `<p class="text-[10px] font-black uppercase tracking-wider text-[var(--text-secondary)]">Slide ${i + 1}</p>` +
                `<p class="title text-sm md:text-md font-bold leading-tight text-[var(--text-primary)] truncate">${title}</p>` +
                '</div>';
            sidebarList.appendChild(btn);
            thumbs.push(btn);
        });
    }

    const footer = document.getElementById('slide-index-footer');
    const headerMobile = document.getElementById('slide-index-header-mobile');
    let current = 0;

    function render() {
        slideEls.forEach((s, i) => {
            s.classList.toggle('active', i === current);
            s.classList.toggle('next', i > current);
        });
        thumbs.forEach((t, i) => {
            t.classList.toggle('active', i === current);
            t.setAttribute('aria-current', i === current ? 'step' : 'false');
        });
        const label = String(current + 1).padStart(2, '0') + ' / ' + String(slideEls.length).padStart(2, '0');
        if (footer) footer.textContent = label;
        if (headerMobile) headerMobile.textContent = label;
    }

    window.goToSlide = function (i) {
        current = Math.max(0, Math.min(slideEls.length - 1, i));
        render();
    };
    window.nextSlide = function () { window.goToSlide(current + 1); };
    window.prevSlide = function () { window.goToSlide(current - 1); };

    thumbs.forEach((t, i) => t.addEventListener('click', () => window.goToSlide(i)));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'PageDown') window.nextSlide();
        if (e.key === 'ArrowLeft' || e.key === 'PageUp') window.prevSlide();
    });

    render();
})();
