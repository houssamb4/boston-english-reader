/* Edit a slide's HTML here to change what that slide shows. */
window.LESSON_SLIDES = [
  /* Slide 1 */
  `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boston English Center</title>
            <base href="https://bostonenglishcenter.com/slider/show/1">
    
    <link rel="preload" as="style" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" /><link rel="stylesheet" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />    <meta name="referrer" content="strict-origin-when-cross-origin">

            <script src="https://bostonenglishcenter.com/template/core/dark-tailwind-storage.min.js"></script>
    
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>

    </head>

<body class="h-full overflow-x-hidden">

<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
            <div class="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
            <div class="slide-ambient-one absolute -top-32 -left-32 h-96 w-96 rounded-full blur-3xl"></div>
            <div class="slide-ambient-two absolute -bottom-40 -right-32 h-[30rem] w-[30rem] rounded-full blur-3xl"></div>
            <div class="slide-ambient-three absolute left-1/2 top-[85%] h-[32rem] w-[32rem] -translate-x-1/2 rounded-full blur-3xl"></div>
        </div>
    
    <div class="slide-top-bar pointer-events-none fixed top-0 left-0 right-0 z-50 h-[3px]" aria-hidden="true"></div>

    <div class="relative z-10">
            <style>
        #introUnitTitleImage:has(#reader-intro-actions:not([hidden])) { overflow-y: auto; }
        #introUnitTitleImage:has(#reader-intro-actions:not([hidden])) > main {
            align-items: safe center;
            padding-block: 0;
        }
        #introUnitTitleImage:has(#reader-intro-actions) #heroImage { margin-block: .25rem; }
        #introUnitTitleImage:has(#reader-intro-actions) #heroImg { max-height: 40dvh; }
                #introUnitTitleImage:has(#reader-intro-actions:not([hidden])) :is(#unitPill, #titleMain) {
            display: none;
        }
                #intro-start-actions:has(#reader-intro-actions:not([hidden])) {
            flex-direction: column;
            align-items: center;
            gap: 1.5rem .875rem;
            max-width: 100%;
        }
        #intro-start-actions:has(#reader-intro-actions:not([hidden])) #startBtn {
            height: 3.25rem;
            gap: .75rem;
            border: 0;
            background: #0754d4;
            box-shadow: 0 4px 12px rgb(7 84 212 / 18%);
            font-size: 1.125rem;
            font-weight: 700;
        }
        #intro-start-actions:has(#reader-intro-actions:not([hidden])) #startBtn:hover {
            background: #164da9;
            transform: none;
        }
        #intro-start-actions:has(#reader-intro-actions:not([hidden])) #startBtn > [aria-hidden] {
            border: 0;
            background: transparent;
        }
        #intro-start-actions:has(#reader-intro-actions:not([hidden])) #intro-youtube a {
            flex-direction: row-reverse;
            width: 100%;
            min-height: 3rem;
            height: auto;
            gap: .625rem;
            padding: .5rem .75rem;
            border: 1px solid #dce4ef;
            border-radius: .75rem;
            background: #fff;
            color: #0f172a;
            box-shadow: none;
            font-size: .875rem;
            font-weight: 700;
        }
        #intro-start-actions:has(#reader-intro-actions) #intro-youtube { margin-top: -.75rem; }
        @media (min-width: 640px) {
            #intro-start-actions:has(#reader-intro-actions:not([hidden])) { flex-flow: row wrap; }
            #intro-start-actions:has(#reader-intro-actions) #intro-youtube { width: 13rem; margin-top: 0; }
            #intro-start-actions:has(#reader-intro-actions:not([hidden])) #intro-youtube a {
                min-height: 3.25rem;
                font-size: 1rem;
            }
            #intro-start-actions:has(#reader-intro-actions) #startBtn { width: 14rem; }
        }
        #intro-start-actions:has(#reader-intro-actions:not([hidden])) #intro-youtube a:hover {
            background: #f8fafc;
            transform: none;
        }
        .dark #intro-start-actions:has(#reader-intro-actions:not([hidden])) #intro-youtube a {
            border-color: #475569;
            background: #1e293b;
            color: #f8fafc;
        }
        .dark #intro-start-actions:has(#reader-intro-actions:not([hidden])) #intro-youtube a:hover {
            background: #334155;
        }
        #intro-start-actions:has(#reader-intro-actions:not([hidden])) #intro-youtube a > [aria-hidden] {
            width: auto;
            height: auto;
            border: 0;
            background: none;
            color: #dc2626;
        }
        #intro-start-actions:has(#reader-intro-actions),
        #intro-actions-slot {
            width: 100%;
            min-width: 0;
        }
        #reader-intro-actions {
            max-width: 57rem;
            margin-inline: auto;
        }
        .reader-intro-ctas {
            display: grid;
            gap: 1.25rem;
            text-align: start;
            font-size: 1rem;
            line-height: 1.45;
            overflow-wrap: anywhere;
        }
        .reader-intro-ctas h3 {
            margin-bottom: .375rem;
            font-weight: 800;
            line-height: 1.25;
            letter-spacing: -.02em;
            text-wrap: balance;
        }
        .reader-intro-ctas a {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: .5rem;
            max-width: 100%;
            text-align: center;
            text-wrap: balance;
            font-weight: 700;
            line-height: 1.35;
        }
        .reader-intro-ctas a::after { content: "→"; flex: none; }
        .reader-intro-ctas[dir="rtl"] a::after { content: "←"; }
        .reader-intro-ctas a:focus-visible { outline: 2px solid var(--layout-text); outline-offset: 3px; }
        .reader-intro-trial a:focus-visible { outline-color: #fff; }
        .reader-intro-button {
            padding: .75rem 1.375rem;
            border-radius: .6875rem;
            color: #fff;
            background: #a44820;
            box-shadow: 0 2px 4px rgb(71 31 9 / 12%);
        }
        .reader-intro-button:hover { background: #853615; }
        .reader-intro-trial {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            padding: clamp(1.125rem, 3vw, 1.5rem) clamp(1rem, 4vw, 2rem);
            border-radius: 1rem;
            background: linear-gradient(110deg, #4c46d8, #315ede);
            box-shadow: 0 4px 14px rgb(49 70 186 / 12%);
            color: #fff;
        }
        .reader-intro-trial h3 { font-size: clamp(1.2rem, 2.6vw, 1.4375rem); }
        .reader-intro-trial p { color: #eef2ff; }
        .reader-intro-trial .reader-intro-button {
            background: #c9510d;
            padding: .9375rem 1.625rem;
            font-size: 1.0625rem;
        }
        .reader-intro-trial .reader-intro-button:hover { background: #ac4007; }
        .reader-intro-school {
            display: grid;
            grid-template-columns: auto minmax(0, 1fr);
            gap: 1rem;
            padding: 1.5rem clamp(1rem, 3vw, 1.5rem);
            border: 1px solid #f2db9c;
            border-radius: 1rem;
            background: #fffae8;
            color: #51483c;
        }
        .reader-intro-school-icon {
            display: grid;
            place-items: center;
            width: 3rem;
            height: 3rem;
            border-radius: .75rem;
            background: #fce9b5;
            color: #99411b;
        }
        .reader-intro-school-label {
            margin-bottom: .125rem;
            font-size: .6875rem;
            font-weight: 800;
            letter-spacing: .06em;
            text-transform: uppercase;
        }
        .reader-intro-ctas[dir="rtl"] :is(h3, .reader-intro-school-label) { letter-spacing: normal; }
        .reader-intro-school h3 { color: #1e293b; font-size: 1.25rem; }
        .reader-intro-school-links {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: .75rem 1.75rem;
            margin-top: 1rem;
        }
        .reader-intro-school-label,
        .reader-intro-school-links a:not(.reader-intro-button) { color: #99411b; }
        .reader-intro-school-links a:not(.reader-intro-button):hover { text-decoration: underline; }
        .dark .reader-intro-school { border-color: #67491f; background: #342714; color: #eeddbd; }
        .dark .reader-intro-school-icon { background: #543919; color: #fdba74; }
        .dark .reader-intro-school h3 { color: #fff5dc; }
        .dark .reader-intro-school-label,
        .dark .reader-intro-school-links a:not(.reader-intro-button) { color: #fdba74; }
        @media (min-width: 768px) {
            .reader-intro-trial { flex-flow: row wrap; align-items: center; column-gap: 2rem; }
            .reader-intro-trial > div { flex: 1 1 20rem; }
            .reader-intro-trial .reader-intro-button { flex: none; }
        }
        @media (max-width: 639px) {
            .reader-intro-school { display: block; padding-block: 1.125rem; }
            .reader-intro-school-icon { float: inline-start; margin-inline-end: .75rem; width: 2.5rem; height: 2.5rem; }
            .reader-intro-school h3 { margin-bottom: .625rem; font-size: 1.125rem; }
            .reader-intro-school h3 + p { clear: both; }
            .reader-intro-school-links { flex-direction: column; align-items: stretch; }
            .reader-intro-school-links a:not(.reader-intro-button) { padding-block: .625rem; }
        }
        .reader-lesson-summary {
            --summary-link: #4338ca;
            --summary-tint: #eef2ff;
            margin-top: 1.25rem;
            padding-inline: clamp(1rem, 3vw, 1.75rem);
            border: 1px solid #e2e8f0;
            border-radius: 1rem;
            background: #fff;
            color: #334155;
            text-align: start;
            font-size: 1rem;
            line-height: 1.65;
            box-shadow: 0 3px 12px rgb(15 23 42 / 4%);
            overflow-wrap: anywhere;
        }
        .dark .reader-lesson-summary {
            --summary-link: #a5b4fc;
            --summary-tint: #312e5c;
            border-color: #475569;
            background: #1e293b;
            color: #e2e8f0;
        }
        .reader-lesson-summary > summary {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: .5rem;
            padding-block: 1.125rem;
            cursor: pointer;
            list-style: none;
            color: var(--layout-text);
            font-size: clamp(1.0625rem, 2.5vw, 1.375rem);
            font-weight: 800;
            line-height: 1.3;
        }
        .reader-lesson-summary > summary::-webkit-details-marker,
        .reader-lesson-summary[open] > summary > .summary-expand,
        .reader-lesson-summary:not([open]) > summary > .summary-collapse { display: none; }
        .reader-lesson-summary > summary > span {
            display: inline-flex;
            align-items: center;
            gap: .625rem;
            padding: .5rem .75rem;
            border-radius: .625rem;
            background: var(--summary-tint);
            white-space: nowrap;
            color: var(--summary-link);
            font-size: .8125rem;
            font-weight: 700;
        }
        .reader-lesson-summary > summary > span::after {
            content: "";
            width: .5rem;
            height: .5rem;
            border-right: 2px solid;
            border-bottom: 2px solid;
            transform: translateY(-20%) rotate(45deg);
        }
        .reader-lesson-summary[open] > summary > span::after { transform: translateY(20%) rotate(225deg); }
        .reader-lesson-summary > summary:hover > span { text-decoration: underline; }
        .reader-lesson-summary > summary:focus-visible { outline: 2px solid var(--summary-link); }
        #reader-lesson-content {
            padding-block: 1.25rem 1.625rem;
            border-top: 1px solid #94a3b84d;
        }
        #reader-lesson-content :is(h1, h2, h3, h4, h5, h6) {
            margin-block: 1.5rem .5rem;
            color: var(--layout-text);
            font-size: 1.0625rem;
            font-weight: 800;
            line-height: 1.4;
        }
        #reader-lesson-content :is(h1, h2) { font-size: 1.25rem; letter-spacing: -.015em; }
        #reader-lesson-content :is(h1, h2, h3, h4, h5, h6):first-child { margin-top: 0; }
        #reader-lesson-content :is(p, ul, ol, blockquote) + :is(p, ul, ol, blockquote) { margin-top: .75rem; }
        #reader-lesson-content :is(ul, ol) { padding-inline-start: 1.5rem; }
        #reader-lesson-content ul { list-style: disc; }
        #reader-lesson-content ol { list-style: decimal; }
        #reader-lesson-content li + li { margin-top: .375rem; }
        #reader-lesson-content li::marker { color: var(--summary-link); font-weight: 700; }
        #reader-lesson-content a { color: var(--summary-link); text-decoration: underline; }
        #reader-lesson-content :is(blockquote, pre, p:has(> br ~ br)) {
            border-inline-start: 3px solid var(--summary-link);
            padding: .875rem 1.125rem;
            border-radius: .625rem;
            background: var(--summary-tint);
            line-height: 1.85;
        }
        #reader-lesson-content pre { white-space: pre-wrap; }
        #reader-lesson-content :is(img, video, iframe) { max-width: 100%; }
        #reader-lesson-content table { display: block; overflow-x: auto; }
        #reader-lesson-content:has(> section + section) {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: 1.25rem 2rem;
        }
        @media (min-width: 768px) {
            #reader-lesson-content:has(> section + section) {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
            #reader-lesson-content > :not(section),
            #reader-lesson-content > section:has(blockquote, pre, table) { grid-column: 1 / -1; }
        }
    </style>
    <div id="introUnitTitleImage" class="font-sans h-[100dvh] overflow-hidden overflow-y-auto">
        <main class="mx-auto flex h-full w-full max-w-5xl items-start justify-center px-4 pb-4 pt-[7vh] sm:items-center sm:px-8 sm:py-5">
            <section class="w-full p-4 sm:p-6">
                <div class="grid place-items-center text-center gap-3 sm:gap-4">
                                            <div id="unitPill"
                             class="inline-flex items-center gap-2 rounded-full px-4 py-2 border border-indigo-500/25 bg-white/70 dark:bg-slate-800/60 backdrop-blur shadow-sm shadow-indigo-500/10 text-[0.72rem] font-black tracking-[0.22em] uppercase select-none pointer-events-none -mb-1 sm:-mb-2">
                            <span class="text-slate-700 dark:text-slate-200">Unit</span>
                            <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 text-white text-[0.7rem] leading-none">
                                4
                            </span>
                        </div>
                    
                    <div id="titleBlock" class="space-y-3 sm:space-y-4">
                        <!-- Unit line (smaller, one line) -->
                        <div class="flex items-center justify-center gap-2 sm:gap-3 flex-nowrap whitespace-nowrap">
                            <div id="titleMain" class="font-black leading-none tracking-[-0.03em] text-lg sm:text-xl lg:text-2xl xl:text-3xl">
                                <span class="text-slate-800 dark:text-slate-100">A2 Advanced</span>
                            </div>
                        </div>

                        <!-- Lesson line (bigger, more important) -->
                                                    <h2 id="titleSub" class="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1">
                                                                    <span class="inline-flex items-center rounded-full px-4 py-1.5 sm:px-5 sm:py-2 text-[0.8rem] sm:text-[0.95rem] lg:text-[1rem] font-black tracking-[0.14em] uppercase text-white bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 border border-white/20 shadow-sm shadow-indigo-500/20">
                                        Lesson 2
                                    </span>
                                
                                                                    <span class="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black leading-[1.02] tracking-[-0.04em]">
                                        <span class="bg-gradient-to-br from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                                            Restaurant Complaints
                                        </span>
                                    </span>
                                                            </h2>
                                            </div>

                                            <div id="heroImage" class="w-full mx-auto mb-2 mt-4 max-w-[380px] sm:max-w-[600px] lg:max-w-[720px]" >
                            <img
                                    id="heroImg"
                                    class="block w-full h-auto max-h-[48dvh] object-contain select-none"
                                    alt="Restaurant complaints lesson illustration."
                                    src="https://www.unileverfoodsolutions.com.ph/free-courses-academy/food-safety-and-hygiene/complaints-food-and-beverage-service/jcr:content/parsys/set1/row2/span12/image_546026452_copy.img.jpg/1747983347065.jpg"
                                    loading="eager"
                                    decoding="async"
                                    draggable="false"
                            />
                        </div>
                    
                    <div id="intro-start-actions" class="mt-1 flex flex-col items-center justify-center gap-3 md:flex-row md:gap-4">
                    <button
                            id="startBtn"
                            type="button"
                            data-next-fallback="slide-2.blade.php"
                            aria-label="Start Session"
                            class="inline-flex h-16 w-64 max-w-full shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 sm:px-7 sm:py-3.5 text-sm sm:text-base font-black text-white border border-white/20 bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 dark:bg-gradient-to-br dark:from-purple-500 dark:via-indigo-600 dark:to-purple-700 shadow-xl shadow-indigo-600/10 transition-transform duration-200 hover:scale-[1.04] active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30"
                    >
                        <span>Start Session</span>
                        <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20 border border-white/25 text-white leading-none" aria-hidden="true"><svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span>
                    </button>
                                            <div id="intro-youtube" class="w-64 max-w-full">
                            <a href="https://www.youtube.com/watch?v=juCUFJJhRps" target="_blank" rel="noopener noreferrer" class="group inline-flex h-16 w-full items-center justify-center gap-3 rounded-xl border border-white/20 bg-gradient-to-br from-red-500 via-red-600 to-rose-700 px-5 py-3 text-sm font-black text-white shadow-lg shadow-red-600/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-600/30 active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500/30 dark:from-red-500 dark:via-red-600 dark:to-rose-600 sm:px-7 sm:py-3.5 sm:text-base" aria-label="Watch on YouTube (opens in a new tab)">
                                <span>Watch on YouTube</span>
                                <span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/20 transition group-hover:bg-white/30" aria-hidden="true">
                                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/></svg>
                                </span>
                            </a>
                        </div>
                                        <div id="reader-intro-actions">
                <div class="reader-intro-ctas" lang="en" dir="ltr">
                    <section class="reader-intro-trial">
                        <div>
                            <h3>Want to practice English with a real teacher?</h3>
                            <p>Join a live online class and use what you learned in this lesson.</p>
                        </div>
                        <a data-lesson-cta="book_trial" class="reader-intro-button" href="https://bostonenglishcenter.com/bookTrial?source=free-36-lessons&amp;lesson=restaurant-complaints&amp;slide=1" target="_top">
                            Book your free trial class
                        </a>
                    </section>
                    <section class="reader-intro-school">
                        <span class="reader-intro-school-icon" aria-hidden="true">
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M3 21V10l9-6 9 6v11M1.5 21h21M12 4V1.5h5M9.5 21v-6h5v6M6.5 12v1m11-1v1M6.5 16v1m11-1v1"></path>
                                <circle cx="12" cy="10" r="1.75"></circle>
                            </svg>
                        </span>
                        <div>
                            <p class="reader-intro-school-label">For schools and teachers</p>
                            <h3>Teach this course to your own students</h3>
                            <p>Talk to an advisor about using our A2 Advanced course and portal in your school.</p>
                            <div class="reader-intro-school-links">
                                <a data-lesson-cta="book_call" class="reader-intro-button" href="https://bostonenglishcenter.com/book-advisor-meeting?source=free-36-lessons&amp;lesson=restaurant-complaints&amp;slide=1" target="_top">
                                    Book a meeting with an advisor
                                </a>
                                <a data-lesson-cta="create_portal" href="https://bostonenglishcenter.com/teaching-material?source=free-36-lessons&amp;lesson=restaurant-complaints&amp;slide=1" target="_top">Or create your free school portal</a>
                            </div>
                        </div>
                    </section>
                </div>
                                    <details class="reader-lesson-summary" open="">
                        <summary>
                            Lesson summary
                            <span class="summary-expand">Show more</span>
                            <span class="summary-collapse">Show less</span>
                        </summary>
                        <article id="reader-lesson-content" dir="auto">
                            <p>Learn how to describe problems with products or services and make complaints politely in shops or restaurants in this free A2 Advanced English lesson. Use the interactive slides to listen to useful expressions, repeat new vocabulary, and practice short conversations. Teachers can use the lesson with a class, and learners can review the examples at their own pace.</p>

<h2>What you will learn</h2>
<ul>
<li>Describe problems with products or services.</li>
<li>Make complaints politely in shops or restaurants.</li>
<li>Ask for help or a solution.</li>
<li>Role-play customer complaint situations.</li>
</ul>

<h2>Making a complaint politely</h2>
<p>Choose a polite expression that fits the situation. Start with a greeting, then explain the problem clearly.</p>
<ul>
<li><strong>Excuse me, I have a problem with...</strong> introduce a complaint politely.</li>
<li><strong>I'm afraid there's a mistake.</strong> point out an error politely.</li>
<li><strong>Could you help me, please?</strong> ask for help.</li>
<li><strong>I'd like to make a complaint.</strong> state your purpose formally.</li>
<li><strong>Would you mind...?</strong> make a polite request.</li>
</ul>
<p>When you make a complaint, stay calm and be polite. A simple reply from staff is <strong>I'm sorry about that. Let me help you.</strong></p>

<h2>Describing the problem</h2>
<p>Explain what is wrong and what you need. Use clear, simple sentences.</p>
<ul>
<li>The food is cold.</li>
<li>This isn't what I ordered.</li>
<li>There's a problem with my bill.</li>
<li>I'd like a refund, please.</li>
</ul>
<p>To ask for a solution, say <strong>Could you fix this, please?</strong> or <strong>Can I speak to the manager?</strong></p>

<h3>A short complaint conversation</h3>
<p><strong>Customer:</strong> Excuse me, I have a problem with my order.<br>
<strong>Waiter:</strong> I'm sorry about that. What's wrong?<br>
<strong>Customer:</strong> This isn't what I ordered. I asked for the chicken salad.<br>
<strong>Waiter:</strong> I'm very sorry. Let me bring you the right dish.<br>
<strong>Customer:</strong> Thank you. I appreciate it.</p>
<button type="button" class="tts-play" id="s3Listen" data-dialogue="slide3-order-problem" data-text="Customer: Excuse me, I have a problem with my order. Waiter: I'm sorry about that. What's wrong? Customer: This isn't what I ordered. I asked for the chicken salad. Waiter: I'm very sorry. Let me bring you the right dish. Customer: Thank you. I appreciate it.">
    <svg class="tts-ico-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
    <svg class="tts-ico-stop" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>
    <span class="tts-label">Listen to the conversation</span>
</button>

<h2>Asking for help and solutions</h2>
<p>Ask <strong>Could you help me, please?</strong> or <strong>Can you fix this?</strong> Answer with <strong>Of course, I'll take care of it.</strong> or <strong>Let me check that for you.</strong></p>
<p><strong>A:</strong> Could you help me, please? My bill is wrong.<br>
<strong>B:</strong> Of course. Let me check that for you.<br>
<strong>A:</strong> Thank you.</p>
<p>Practice the complaint vocabulary in the slides: complaint, refund, order, bill, manager, mistake, solution, polite, customer, service, quality, and receipt. Listen to each word, repeat it, and use it in a sentence.</p>

<h2>Practice with the interactive lesson</h2>
<ol>
<li>Review the warm-up activity and match complaints with responses.</li>
<li>Listen to the polite complaint expressions and repeat them aloud.</li>
<li>Practice describing problems with products or services.</li>
<li>Role-play customer complaint situations in pairs.</li>
<li>Complete the complaint matching activity.</li>
</ol>

<h2>Homework: write a complaint</h2>
<p>Write three sentences about a problem with a product or service. Use this guide:</p>
<ul>
<li>I have a problem with ...</li>
<li>The problem is ...</li>
<li>I'd like ...</li>
</ul>
<p>Read your complaint aloud. At the end of the lesson, share one new word or expression you learned.</p>

<h2>Using this lesson in class</h2>
<p>Begin with a short review of the warm-up activity, then invite learners to describe a problem politely. Let them listen before repeating the complaint expressions. For speaking practice, ask learners to work in pairs, take the roles of customer and staff, and role-play complaint situations. Finish with the three-sentence complaint and a short review.</p>
<p>Explore more lessons in our <a href="https://bostonenglishcenter.com/free-english-materials" target="_top">free A2 English teaching materials</a>.</p>
                        </article>
                    </details>
                            </div>
                    </div>
                </div>
            </section>
        </main>
    </div>
    </div>
</div>

    <script>
        document.addEventListener("DOMContentLoaded", () => {
            const root = document.getElementById("introUnitTitleImage");
            if (!root) return;

            const slot = document.getElementById('intro-actions-slot');
            try {
                if (window.frameElement?.closest('.slide')?.matches(':first-of-type')) {
                    const reader = window.parent;
                    const actions = reader.document.getElementById('reader-intro-actions');
                    if (actions) {
                        const pageTitle = reader.document.querySelector('.reader-lesson-heading h1');
                        const articleTitle = actions.querySelector('#reader-lesson-content > h1:first-child');
                        const titleText = el => el.textContent.trim().replace(/\\s+/g, ' ');
                        if (pageTitle && articleTitle && titleText(pageTitle) === titleText(articleTitle)) {
                            articleTitle.remove();
                        }
                        // Resolve relative links against the lesson URL before moving them into the iframe.
                        actions.querySelectorAll('#reader-lesson-content a[href]:not([target]):not([href^="#"])').forEach(link => {
                            link.setAttribute('href', link.href);
                            link.target = '_top';
                        });
                        slot.append(actions);
                        slot.hidden = false;
                        actions.hidden = false;
                        window.addEventListener('pagehide', (event) => {
                            // Back/forward cache restores this slide without rerunning DOMContentLoaded.
                            if (event.persisted) return;
                            actions.hidden = true;
                            reader.document.getElementById('slides-wrapper').before(actions);
                        });
                    }
                }
            } catch (_) {
                // Standalone or cross-origin embeds do not have access to the reader actions.
            }

            const youtube = document.getElementById('intro-youtube');
            if (youtube) {
                try {
                    const reader = window.parent;
                    const fallback = reader.document.getElementById('reader-first-slide-youtube');
                    if (fallback && window.frameElement?.closest('.slide')?.matches(':first-of-type')) {
                        fallback.hidden = true;
                    }
                } catch (e) {}
            }

            const els = {
                unit: document.getElementById("unitPill"),
                titleBlock: document.getElementById("titleBlock"),
                hero: document.getElementById("heroImage"),
                btn: document.getElementById("startBtn"),
            };

            function goToNextSlide() {
                const fallback = els.btn?.dataset?.nextFallback || "slide-2.blade.php";

                try {
                    if (window.parent && typeof window.parent.nextSlide === "function") {
                        window.parent.nextSlide();
                        return;
                    }
                } catch (e) {}

                try {
                    if (window.parent && window.parent !== window) {
                        window.parent.postMessage({ type: "BEC_NAV", action: "next" }, "*");
                        return;
                    }
                } catch (e) {}

                if (fallback) {
                    window.location.href = fallback;
                }
            }

            window.resetSlide = () => {};

            if (!els.btn) return;

            els.btn.addEventListener("click", () => {
                goToNextSlide();
            });
        });
    </script>
</body>
</html>
`,
  /* Slide 2 */
  `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boston English Center</title>

    <link rel="preload" as="style" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <link rel="stylesheet" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <script src="https://bostonenglishcenter.com/template/core/dark-tailwind-storage.min.js"></script>
    <style>
        .bec-slide { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
        .bec-slide .kicker { display:inline-block; margin-bottom:.75rem; padding:.35rem .85rem; border-radius:9999px;
            font-size:.72rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:#fff;
            background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb); }
        .bec-slide h1 { margin:0 0 1.25rem; font-size:clamp(1.6rem,4vw,2.6rem); font-weight:900; line-height:1.1;
            letter-spacing:-.03em; background:linear-gradient(135deg,#4f46e5,#3b82f6); -webkit-background-clip:text;
            background-clip:text; color:transparent; }
        .bec-slide .lead { font-size:1.15rem; font-weight:700; color:#334155; }
        .bec-slide ul, .bec-slide ol { padding-inline-start:1.5rem; }
        .bec-slide li { margin:.4rem 0; line-height:1.6; }
        .bec-slide ul { list-style:disc; } .bec-slide ol { list-style:decimal; }
        .bec-slide li::marker { color:#4f46e5; font-weight:800; }
        .bec-slide table { width:100%; border-collapse:collapse; margin-top:.5rem; font-size:1rem; }
        .bec-slide th, .bec-slide td { border:1px solid #e2e8f0; padding:.55rem .75rem; text-align:left; vertical-align:top; }
        .bec-slide th { background:#eef2ff; font-weight:800; color:#3730a3; }
        .bec-slide .dialogue p { margin:.35rem 0; line-height:1.55; }
        .bec-slide .dialogue b { color:#4338ca; }
        .bec-slide .note { margin-top:1rem; font-style:italic; color:#64748b; }
        .dark .bec-slide .lead { color:#e2e8f0; }
        .dark .bec-slide th, .dark .bec-slide td { border-color:#475569; }
        .dark .bec-slide th { background:#312e5c; color:#c7d2fe; }
        .dark .bec-slide .dialogue b { color:#a5b4fc; }
        .dark .bec-slide .note { color:#94a3b8; }
    </style>

</head>
<body class="h-full overflow-x-hidden">
<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
    <div class="relative z-10">
        <div class="relative min-h-[100dvh] w-full overflow-x-hidden overflow-y-auto">
            <div class="bec-slide mx-auto flex min-h-[100dvh] w-full max-w-[900px] flex-col justify-center gap-4 px-6 py-10">
<style>
.wm-wrap{margin-top:.75rem;border:1px solid #e2e8f0;border-radius:1.25rem;background:linear-gradient(180deg,#ffffff,#f8fafc);padding:1.25rem 1.25rem 1.5rem;box-shadow:0 10px 30px -12px rgb(79 70 229 / 18%)}
.dark .wm-wrap{border-color:#334155;background:linear-gradient(180deg,#1e293b,#0f172a);box-shadow:0 10px 30px -12px rgb(0 0 0 / 45%)}
.wm-head{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem .75rem;margin:0 0 1rem}
.wm-tag{display:inline-block;padding:.25rem .7rem;border-radius:9999px;font-size:.68rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);box-shadow:0 4px 12px -4px rgb(79 70 229 / 55%)}
.wm-title{font-weight:800;color:#1e293b;font-size:1.05rem}
.dark .wm-title{color:#e2e8f0}
.wm-cast{font-size:.85rem;color:#64748b}
.dark .wm-cast{color:#94a3b8}
.wm-instruction{margin:.25rem 0 1.1rem;font-style:italic;color:#475569}
.dark .wm-instruction{color:#cbd5e1}
.wm-start{display:inline-flex;align-items:center;gap:.55rem;padding:.75rem 1.6rem;border:none;border-radius:9999px;font-weight:800;font-size:1rem;letter-spacing:.06em;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);cursor:pointer;box-shadow:0 10px 24px -8px rgb(79 70 229 / 60%);transition:transform .12s,box-shadow .12s,filter .12s}
.wm-start:hover{transform:translateY(-2px);filter:brightness(1.06);box-shadow:0 14px 30px -8px rgb(79 70 229 / 70%)}
.wm-start:active{transform:scale(.97)}
.wm-board{display:grid;grid-template-columns:1fr;gap:.85rem;margin-top:.5rem}
@media(min-width:600px){.wm-board{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr) minmax(0,1.15fr);align-items:start}}
.wm-col{display:flex;flex-direction:column;gap:.85rem}
.wm-card{padding:.75rem .9rem;border-radius:.85rem;font-size:.9rem;line-height:1.45;color:#fff;font-weight:600;box-shadow:0 6px 16px -8px rgb(30 41 59 / 55%);cursor:grab;transition:transform .12s,box-shadow .12s;border:1px solid rgb(255 255 255 / 18%)}
.wm-card:hover{transform:translateY(-2px);box-shadow:0 12px 24px -10px rgb(30 41 59 / 65%)}
.wm-card.dragging{opacity:.45}
.wm-card.selected{outline:3px solid #4f46e5;outline-offset:2px}
.wm-card.placed{cursor:default;box-shadow:none}
.wm-card b{font-weight:800;opacity:.92}
.wm-c1{background:linear-gradient(135deg,#6366f1,#4f46e5)}
.wm-c2{background:linear-gradient(135deg,#8b5cf6,#7c3aed)}
.wm-c3{background:linear-gradient(135deg,#3b82f6,#2563eb)}
.wm-c4{background:linear-gradient(135deg,#0ea5e9,#0284c7)}
.wm-c5{background:linear-gradient(135deg,#a855f7,#9333ea)}
.wm-c6{background:linear-gradient(135deg,#4f46e5,#3730a3)}
.wm-slot{min-height:3.6rem;border:2px dashed #c7d2fe;border-radius:.85rem;background:#f8faff;display:flex;align-items:center;justify-content:center;padding:.35rem;transition:border-color .15s,background .15s,transform .15s}
.dark .wm-slot{background:#1e293b;border-color:#4338ca}
.wm-slot.over{border-color:#4f46e5;border-style:solid;background:#eef2ff;transform:scale(1.02)}
.dark .wm-slot.over{background:#312e5c}
.wm-slot.correct{border-color:#16a34a;border-style:solid;background:#f0fdf4}
.dark .wm-slot.correct{background:#14321f}
.wm-slot.wrong{border-color:#dc2626;border-style:solid;background:#fef2f2}
.dark .wm-slot.wrong{background:#3a1a1a}
.wm-slot .wm-card{width:100%;box-shadow:none;cursor:default}
.wm-def{display:flex;align-items:center;font-size:.95rem;line-height:1.5;color:#0f172a;min-height:3.6rem;padding:.5rem .85rem;border-radius:.85rem;background:#f1f5f9;border:1px solid #e2e8f0}
.dark .wm-def{color:#e2e8f0;background:#1e293b;border-color:#334155}
.wm-def b{font-weight:800;margin-right:.35rem;color:#4f46e5}
.dark .wm-def b{color:#a5b4fc}
.wm-actions{display:flex;flex-wrap:wrap;align-items:center;gap:.75rem;margin-top:1.5rem}
.wm-btn{padding:.7rem 1.35rem;border-radius:9999px;font-weight:800;font-size:.95rem;cursor:pointer;border:1px solid transparent;transition:background .15s,transform .1s,box-shadow .15s}
.wm-btn:active{transform:scale(.97)}
.wm-btn-primary{color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);box-shadow:0 8px 20px -8px rgb(79 70 229 / 60%)}
.wm-btn-primary:hover{filter:brightness(1.07)}
.wm-btn-ghost{color:#4f46e5;background:#fff;border-color:#c7d2fe}
.dark .wm-btn-ghost{color:#c7d2fe;background:#1e293b;border-color:#4338ca}
.wm-btn-ghost:hover{background:#eef2ff}
.dark .wm-btn-ghost:hover{background:#312e5c}
.wm-score{font-weight:800;color:#4f46e5}
.dark .wm-score{color:#a5b4fc}
.wm-answers{margin-top:1.5rem;border:1px solid #e2e8f0;border-radius:1rem;background:#fff;padding:0 1.15rem}
.dark .wm-answers{border-color:#475569;background:#1e293b}
.wm-answers>summary{padding:.9rem 0;cursor:pointer;font-weight:800;color:#4f46e5}
.dark .wm-answers>summary{color:#a5b4fc}
.wm-answer-list{margin:0 0 1rem;padding-inline-start:1.5rem}
.wm-answer-list li{margin:.5rem 0;line-height:1.5;color:#334155}
.dark .wm-answer-list li{color:#e2e8f0}
.wm-answer-list b{color:#4338ca}
.dark .wm-answer-list b{color:#a5b4fc}
.wm-arrow{color:#94a3b8;font-weight:800;padding:0 .25rem}
</style>
<span class="kicker">Practice 1</span>
                <h1>Warm-Up Revision Activity</h1>
                <div class="bec-slide-body">
<p class="lead">Neighbour Complaints &mdash; Match the Complaints with the Responses</p>

<div class="wm-wrap">
  <div class="wm-head">
    <span class="wm-tag">Scenario 6</span>
    <span class="wm-title">Addressing a Noise Complaint</span>
    <span class="wm-cast">by Simge (Neighbour) &amp; Wilson (Tenant)</span>
  </div>
  <p class="wm-instruction">Drag and drop each keyword next to its definition.</p>
  <button type="button" id="wmStart" class="wm-start">&#9654; START</button>

  <div class="wm-game" id="wmGame" hidden>
    <div class="wm-board" id="wmBoard">
      <div class="wm-col" id="wmPool">
        <div class="wm-card wm-c1" draggable="true" data-id="t1"><b>Tenant:</b> Can you use the washing machine in the morning until it is repairs?</div>
        <div class="wm-card wm-c2" draggable="true" data-id="t2"><b>Tenant:</b> May I suggest, can you adjust the timer of the washing machine to start at the morning.</div>
        <div class="wm-card wm-c3" draggable="true" data-id="t3"><b>Tenant:</b> Every evening at around 10 o&rsquo;clock. I hear the sound of a washing machine.</div>
        <div class="wm-card wm-c4" draggable="true" data-id="t4"><b>Tenant:</b> Thank you very much for your listening to me. Have a great night.</div>
        <div class="wm-card wm-c5" draggable="true" data-id="t5"><b>Tenant:</b> Thank you, I&rsquo;m fine. I just want to speak with you about excessive noise. I&rsquo;m not sure if the noise is coming from your flat.</div>
        <div class="wm-card wm-c6" draggable="true" data-id="t6"><b>Tenant:</b> Hi, I&rsquo;m Wilson I live next door to you. I&rsquo;m your neighbour. How are you?</div>
      </div>
      <div class="wm-col" id="wmSlots">
        <div class="wm-slot" data-answer="t1"></div>
        <div class="wm-slot" data-answer="t2"></div>
        <div class="wm-slot" data-answer="t3"></div>
        <div class="wm-slot" data-answer="t4"></div>
        <div class="wm-slot" data-answer="t5"></div>
        <div class="wm-slot" data-answer="t6"></div>
      </div>
      <div class="wm-col" id="wmDefs">
        <div class="wm-def"><b>Neighbour:</b> You too.</div>
        <div class="wm-def"><b>Neighbour:</b> I&rsquo;m so sorry. That is from my flat. I need to repair the washing machine but I haven&rsquo;t had time because I have been working so hard.</div>
        <div class="wm-def"><b>Neighbour:</b> Hi Wilson. I&rsquo;m Simge. I&rsquo;m OK, thank you, how about you?</div>
        <div class="wm-def"><b>Neighbour:</b> Oh really? Can you describe the noise that you can hear?</div>
        <div class="wm-def"><b>Neighbour:</b> Sorry, Wilson I can&rsquo;t because I work in the mornings. But don&rsquo;t worry. I am going to repair washing machine this weekend.</div>
        <div class="wm-def"><b>Neighbour:</b> Yes, of course. That is a good idea. I didn&rsquo;t think of it. I am going to try adjust the timer. Thank you for your suggestion.</div>
      </div>
    </div>

    <div class="wm-actions">
      <button type="button" id="wmSubmit" class="wm-btn wm-btn-primary">Submit Answers</button>
      <button type="button" id="wmShow" class="wm-btn wm-btn-ghost">Show correct answer</button>
      <span id="wmScore" class="wm-score" aria-live="polite"></span>
    </div>
  </div>

  <details class="wm-answers" id="wmAnswers">
    <summary>Correct Answers</summary>
    <ol class="wm-answer-list">
      <li><b>Tenant:</b> Can you use the washing machine in the morning until it is repairs? <span class="wm-arrow">&rarr;</span> <b>Neighbour:</b> Sorry, Wilson I can&rsquo;t because I work in the mornings. But don&rsquo;t worry. I am going to repair washing machine this weekend.</li>
      <li><b>Tenant:</b> May I suggest, can you adjust the timer of the washing machine to start at the morning. <span class="wm-arrow">&rarr;</span> <b>Neighbour:</b> Yes, of course. That is a good idea. I didn&rsquo;t think of it. I am going to try adjust the timer. Thank you for your suggestion.</li>
      <li><b>Tenant:</b> Every evening at around 10 o&rsquo;clock. I hear the sound of a washing machine. <span class="wm-arrow">&rarr;</span> <b>Neighbour:</b> I&rsquo;m so sorry. That is from my flat. I need to repair the washing machine but I haven&rsquo;t had time because I have been working so hard.</li>
      <li><b>Tenant:</b> Thank you very much for your listening to me. Have a great night. <span class="wm-arrow">&rarr;</span> <b>Neighbour:</b> You too.</li>
      <li><b>Tenant:</b> Thank you, I&rsquo;m fine. I just want to speak with you about excessive noise. I&rsquo;m not sure if the noise is coming from your flat. <span class="wm-arrow">&rarr;</span> <b>Neighbour:</b> Oh really? Can you describe the noise that you can hear?</li>
      <li><b>Tenant:</b> Hi, I&rsquo;m Wilson I live next door to you. I&rsquo;m your neighbour. How are you? <span class="wm-arrow">&rarr;</span> <b>Neighbour:</b> Hi Wilson. I&rsquo;m Simge. I&rsquo;m OK, thank you, how about you?</li>
    </ol>
  </details>
</div>

<script>
(function(){
  var game = document.getElementById('wmGame');
  var start = document.getElementById('wmStart');
  var pool = document.getElementById('wmPool');
  var submit = document.getElementById('wmSubmit');
  var show = document.getElementById('wmShow');
  var score = document.getElementById('wmScore');
  var answers = document.getElementById('wmAnswers');
  if(!game||!start) return;

  start.addEventListener('click', function(){ game.hidden = false; start.hidden = true; });

  var dragEl = null;
  function cards(){ return Array.prototype.slice.call(document.querySelectorAll('.wm-card')); }
  function slots(){ return Array.prototype.slice.call(document.querySelectorAll('.wm-slot')); }

  cards().forEach(function(c){
    c.addEventListener('dragstart', function(e){ dragEl = c; c.classList.add('dragging'); try{ e.dataTransfer.setData('text/plain', c.dataset.id); }catch(_){} });
    c.addEventListener('dragend', function(){ c.classList.remove('dragging'); });
    c.addEventListener('click', function(){
      if(c.classList.contains('placed')) return;
      cards().forEach(function(x){ x.classList.remove('selected'); });
      c.classList.add('selected');
    });
  });

  function place(card, slot){
    if(!card || !slot) return;
    var existing = slot.querySelector('.wm-card');
    if(existing && existing !== card){ pool.appendChild(existing); existing.classList.remove('placed'); }
    slot.appendChild(card);
    card.classList.add('placed'); card.classList.remove('selected');
    slot.classList.remove('correct','wrong');
    score.textContent = '';
  }

  slots().forEach(function(slot){
    slot.addEventListener('dragover', function(e){ e.preventDefault(); slot.classList.add('over'); });
    slot.addEventListener('dragleave', function(){ slot.classList.remove('over'); });
    slot.addEventListener('drop', function(e){ e.preventDefault(); slot.classList.remove('over'); place(dragEl, slot); });
    slot.addEventListener('click', function(){ var sel = document.querySelector('.wm-card.selected'); if(sel) place(sel, slot); });
  });

  pool.addEventListener('dragover', function(e){ e.preventDefault(); });
  pool.addEventListener('drop', function(e){ e.preventDefault(); if(dragEl){ pool.appendChild(dragEl); dragEl.classList.remove('placed'); } });

  submit.addEventListener('click', function(){
    var correct = 0, total = slots().length;
    slots().forEach(function(slot){
      var card = slot.querySelector('.wm-card');
      slot.classList.remove('correct','wrong');
      if(!card) return;
      if(card.dataset.id === slot.dataset.answer){ slot.classList.add('correct'); correct++; } else { slot.classList.add('wrong'); }
    });
    score.textContent = correct + ' / ' + total + ' correct';
  });

  show.addEventListener('click', function(){ answers.open = true; answers.scrollIntoView({behavior:'smooth', block:'nearest'}); });
})();
</script>
</div>
            </div>
        </div>
    </div>
</div>
</body>
</html>
`,
  /* Slide 3 */
  `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boston English Center</title>

    <link rel="preload" as="style" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <link rel="stylesheet" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <script src="https://bostonenglishcenter.com/template/core/dark-tailwind-storage.min.js"></script>
    <style>
        .bec-slide { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
        .bec-slide .kicker { display:inline-block; margin-bottom:.75rem; padding:.35rem .85rem; border-radius:9999px;
            font-size:.72rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:#fff;
            background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb); }
        .bec-slide h1 { margin:0 0 1.25rem; font-size:clamp(1.6rem,4vw,2.6rem); font-weight:900; line-height:1.1;
            letter-spacing:-.03em; background:linear-gradient(135deg,#4f46e5,#3b82f6); -webkit-background-clip:text;
            background-clip:text; color:transparent; }
        .bec-slide .lead { font-size:1.15rem; font-weight:700; color:#334155; }
        .bec-slide ul, .bec-slide ol { padding-inline-start:1.5rem; }
        .bec-slide li { margin:.4rem 0; line-height:1.6; }
        .bec-slide ul { list-style:disc; } .bec-slide ol { list-style:decimal; }
        .bec-slide li::marker { color:#4f46e5; font-weight:800; }
        .bec-slide table { width:100%; border-collapse:collapse; margin-top:.5rem; font-size:1rem; }
        .bec-slide th, .bec-slide td { border:1px solid #e2e8f0; padding:.55rem .75rem; text-align:left; vertical-align:top; }
        .bec-slide th { background:#eef2ff; font-weight:800; color:#3730a3; }
        .bec-slide .dialogue p { margin:.35rem 0; line-height:1.55; }
        .bec-slide .dialogue b { color:#4338ca; }
        .bec-slide .note { margin-top:1rem; font-style:italic; color:#64748b; }
        .dark .bec-slide .lead { color:#e2e8f0; }
        .dark .bec-slide th, .dark .bec-slide td { border-color:#475569; }
        .dark .bec-slide th { background:#312e5c; color:#c7d2fe; }
        .dark .bec-slide .dialogue b { color:#a5b4fc; }
        .dark .bec-slide .note { color:#94a3b8; }
    </style>

</head>
<body class="h-full overflow-x-hidden">
<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
    <div class="relative z-10">
        <div class="relative min-h-[100dvh] w-full overflow-x-hidden overflow-y-auto">
            <div class="bec-slide mx-auto flex min-h-[100dvh] w-full max-w-[900px] flex-col justify-center gap-4 px-6 py-10">
                <span class="kicker">Video &amp; Transcript</span>
                <h1>Restaurant Complaints</h1>
                <div class="bec-slide-body">
<style>
.vt-wrap{margin-top:.5rem}
.vt-lead{display:flex;align-items:center;gap:.6rem;margin:0 0 1.1rem;font-size:1.05rem;font-weight:700;color:#475569}
.dark .vt-lead{color:#cbd5e1}
.vt-lead .vt-dot{display:inline-flex;height:1.9rem;width:1.9rem;flex:0 0 auto;align-items:center;justify-content:center;border-radius:9999px;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);color:#fff;box-shadow:0 6px 16px -6px rgb(79 70 229 / 60%)}
.vt-lead .vt-dot svg{height:1.05rem;width:1.05rem}
.vt-chat{display:flex;flex-direction:column;gap:.7rem;margin:0 0 1.5rem}
.vt-line{display:flex;gap:.7rem;align-items:flex-start;max-width:88%}
.vt-line.right{margin-left:auto;flex-direction:row-reverse}
.vt-avatar{display:inline-flex;height:2.1rem;width:2.1rem;flex:0 0 auto;align-items:center;justify-content:center;border-radius:9999px;font-weight:900;font-size:.8rem;color:#fff;box-shadow:0 6px 14px -6px rgb(30 41 59 / 55%)}
.vt-avatar.cust{background:linear-gradient(135deg,#7c3aed,#4f46e5)}
.vt-avatar.wait{background:linear-gradient(135deg,#0ea5e9,#0284c7)}
.vt-bubble{padding:.7rem .95rem;border-radius:1rem;font-size:.95rem;line-height:1.5;box-shadow:0 8px 20px -14px rgb(30 41 59 / 55%);border:1px solid transparent}
.vt-bubble .vt-who{display:block;font-size:.72rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;margin-bottom:.15rem;opacity:.85}
.vt-line.left .vt-bubble{background:linear-gradient(180deg,#ffffff,#f8fafc);border-color:#e2e8f0;color:#1e293b;border-top-left-radius:.25rem}
.dark .vt-line.left .vt-bubble{background:linear-gradient(180deg,#1e293b,#0f172a);border-color:#334155;color:#e2e8f0}
.vt-line.left .vt-bubble .vt-who{color:#4f46e5}
.dark .vt-line.left .vt-bubble .vt-who{color:#a5b4fc}
.vt-line.right .vt-bubble{background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);color:#fff;border-top-right-radius:.25rem}
.vt-line.right .vt-bubble .vt-who{color:#e0e7ff}
.vt-video{margin-top:.5rem;border-radius:1.1rem;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 18px 40px -22px rgb(79 70 229 / 55%);background:#000}
.dark .vt-video{border-color:#334155}
.vt-video-frame{position:relative;width:100%;aspect-ratio:16/9}
.vt-video-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.vt-video-cap{display:flex;align-items:center;gap:.55rem;padding:.7rem 1rem;background:#eef2ff;color:#3730a3;font-weight:700;font-size:.88rem}
.dark .vt-video-cap{background:#312e5c;color:#c7d2fe}
.vt-video-cap svg{height:1.1rem;width:1.1rem;flex:0 0 auto}
.vt-divider{display:flex;align-items:center;gap:.85rem;margin:1.6rem 0 1.3rem}
.vt-divider::before,.vt-divider::after{content:'';flex:1;height:2px;border-radius:9999px;background:linear-gradient(90deg,transparent,#c7d2fe,transparent)}
.dark .vt-divider::before,.dark .vt-divider::after{background:linear-gradient(90deg,transparent,#4338ca,transparent)}
.vt-divider-label{display:inline-flex;align-items:center;gap:.5rem;flex:0 0 auto;padding:.4rem 1rem;border-radius:9999px;font-size:.72rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);box-shadow:0 6px 16px -6px rgb(79 70 229 / 60%)}
.vt-divider-label svg{height:.95rem;width:.95rem}
</style>
<div class="vt-wrap">
  <p class="vt-lead">
    <span class="vt-dot" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg></span>
    Let&rsquo;s watch this video. Read the transcript below and follow along.
  </p>
  <div class="vt-video">
    <div class="vt-video-frame">
      <iframe src="https://www.youtube.com/embed/xrjELw1ZKe8" title="Restaurant Complaints video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
    </div>
    <div class="vt-video-cap">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/></svg>
      Watch the video — Restaurant Complaints
    </div>
  </div>
  <div class="vt-divider" role="separator" aria-label="Transcript">
    <span class="vt-divider-label"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>Transcript</span>
  </div>
  <div class="vt-chat">
    <div class="vt-line left">
      <span class="vt-avatar cust" aria-hidden="true">C</span>
      <div class="vt-bubble"><span class="vt-who">Customer</span>Excuse me. Could I tell you something about my food?</div>
    </div>
    <div class="vt-line right">
      <span class="vt-avatar wait" aria-hidden="true">W</span>
      <div class="vt-bubble"><span class="vt-who">Waiter</span>Of course. What&rsquo;s the problem?</div>
    </div>
    <div class="vt-line left">
      <span class="vt-avatar cust" aria-hidden="true">C</span>
      <div class="vt-bubble"><span class="vt-who">Customer</span>My chicken pasta is cold and the chicken looks a little undercooked.</div>
    </div>
    <div class="vt-line right">
      <span class="vt-avatar wait" aria-hidden="true">W</span>
      <div class="vt-bubble"><span class="vt-who">Waiter</span>I&rsquo;m very sorry about that. That shouldn&rsquo;t happen. Let me take it back to the kitchen.</div>
    </div>
    <div class="vt-line left">
      <span class="vt-avatar cust" aria-hidden="true">C</span>
      <div class="vt-bubble"><span class="vt-who">Customer</span>Thank you.</div>
    </div>
    <div class="vt-line right">
      <span class="vt-avatar wait" aria-hidden="true">W</span>
      <div class="vt-bubble"><span class="vt-who">Waiter</span>Would you like the same dish again or something different?</div>
    </div>
    <div class="vt-line left">
      <span class="vt-avatar cust" aria-hidden="true">C</span>
      <div class="vt-bubble"><span class="vt-who">Customer</span>The same dish is fine, but please make sure it&rsquo;s cooked well.</div>
    </div>
    <div class="vt-line right">
      <span class="vt-avatar wait" aria-hidden="true">W</span>
      <div class="vt-bubble"><span class="vt-who">Waiter</span>No problem. I&rsquo;ll tell the chef. Thank you for your patience.</div>
    </div>
    <div class="vt-line left">
      <span class="vt-avatar cust" aria-hidden="true">C</span>
      <div class="vt-bubble"><span class="vt-who">Customer</span>Thanks for helping.</div>
    </div>
    <div class="vt-line right">
      <span class="vt-avatar wait" aria-hidden="true">W</span>
      <div class="vt-bubble"><span class="vt-who">Waiter</span>While you wait, can I offer you a free drink? Maybe a soft drink or some water?</div>
    </div>
    <div class="vt-line left">
      <span class="vt-avatar cust" aria-hidden="true">C</span>
      <div class="vt-bubble"><span class="vt-who">Customer</span>A glass of water would be great. Thank you.</div>
    </div>
    <div class="vt-line right">
      <span class="vt-avatar wait" aria-hidden="true">W</span>
      <div class="vt-bubble"><span class="vt-who">Waiter</span>Of course. I&rsquo;ll bring that right away.</div>
    </div>
    <div class="vt-line right">
      <span class="vt-avatar wait" aria-hidden="true">W</span>
      <div class="vt-bubble"><span class="vt-who">Waiter</span>Here is your new chicken pasta. Could you check if it&rsquo;s okay now?</div>
    </div>
    <div class="vt-line left">
      <span class="vt-avatar cust" aria-hidden="true">C</span>
      <div class="vt-bubble"><span class="vt-who">Customer</span>Yes, it&rsquo;s hot and tastes good now.</div>
    </div>
    <div class="vt-line right">
      <span class="vt-avatar wait" aria-hidden="true">W</span>
      <div class="vt-bubble"><span class="vt-who">Waiter</span>Wonderful. We also removed it from your bill.</div>
    </div>
    <div class="vt-line left">
      <span class="vt-avatar cust" aria-hidden="true">C</span>
      <div class="vt-bubble"><span class="vt-who">Customer</span>Oh, thank you very much.</div>
    </div>
    <div class="vt-line right">
      <span class="vt-avatar wait" aria-hidden="true">W</span>
      <div class="vt-bubble"><span class="vt-who">Waiter</span>You&rsquo;re welcome. Enjoy the rest of your meal.</div>
    </div>
  </div>
</div>
</div>
            </div>
        </div>
    </div>
</div>
</body>
</html>
`,
  /* Slide 4 */
  `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boston English Center</title>

    <link rel="preload" as="style" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <link rel="stylesheet" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <script src="https://bostonenglishcenter.com/template/core/dark-tailwind-storage.min.js"></script>
    <style>
        .bec-slide { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
        .bec-slide .kicker { display:inline-block; margin-bottom:.75rem; padding:.35rem .85rem; border-radius:9999px;
            font-size:.72rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:#fff;
            background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb); }
        .bec-slide h1 { margin:0 0 1.25rem; font-size:clamp(1.6rem,4vw,2.6rem); font-weight:900; line-height:1.1;
            letter-spacing:-.03em; background:linear-gradient(135deg,#4f46e5,#3b82f6); -webkit-background-clip:text;
            background-clip:text; color:transparent; }
        .bec-slide .lead { font-size:1.15rem; font-weight:700; color:#334155; }
        .bec-slide ul, .bec-slide ol { padding-inline-start:1.5rem; }
        .bec-slide li { margin:.4rem 0; line-height:1.6; }
        .bec-slide ul { list-style:disc; } .bec-slide ol { list-style:decimal; }
        .bec-slide li::marker { color:#4f46e5; font-weight:800; }
        .bec-slide table { width:100%; border-collapse:collapse; margin-top:.5rem; font-size:1rem; }
        .bec-slide th, .bec-slide td { border:1px solid #e2e8f0; padding:.55rem .75rem; text-align:left; vertical-align:top; }
        .bec-slide th { background:#eef2ff; font-weight:800; color:#3730a3; }
        .bec-slide .dialogue p { margin:.35rem 0; line-height:1.55; }
        .bec-slide .dialogue b { color:#4338ca; }
        .bec-slide .note { margin-top:1rem; font-style:italic; color:#64748b; }
        .dark .bec-slide .lead { color:#e2e8f0; }
        .dark .bec-slide th, .dark .bec-slide td { border-color:#475569; }
        .dark .bec-slide th { background:#312e5c; color:#c7d2fe; }
        .dark .bec-slide .dialogue b { color:#a5b4fc; }
        .dark .bec-slide .note { color:#94a3b8; }
    </style>

</head>
<body class="h-full overflow-x-hidden">
<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
    <div class="relative z-10">
        <div class="relative min-h-[100dvh] w-full overflow-x-hidden overflow-y-auto">
            <div class="bec-slide mx-auto flex min-h-[100dvh] w-full max-w-[900px] flex-col justify-center gap-4 px-6 py-10">
                <span class="kicker">New Vocabulary 1</span>
                <h1>Word / Phrase &ndash; Meaning</h1>
                <div class="bec-slide-body">
<style>
.nv-wrap{margin-top:.5rem}
.nv-lead{display:flex;align-items:center;gap:.6rem;margin:0 0 1.1rem;font-size:1.02rem;font-weight:700;color:#475569}
.dark .nv-lead{color:#cbd5e1}
.nv-lead .nv-dot{display:inline-flex;height:1.9rem;width:1.9rem;flex:0 0 auto;align-items:center;justify-content:center;border-radius:9999px;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);color:#fff;box-shadow:0 6px 16px -6px rgb(79 70 229 / 60%)}
.nv-lead .nv-dot svg{height:1.05rem;width:1.05rem}
.nv-table{width:100%;border-collapse:separate;border-spacing:0;border-radius:1.1rem;overflow:hidden;box-shadow:0 16px 40px -24px rgb(79 70 229 / 55%);border:1px solid #e2e8f0}
.dark .nv-table{border-color:#334155;box-shadow:0 16px 40px -24px rgb(0 0 0 / 60%)}
.nv-table thead th{background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);color:#fff;font-weight:800;font-size:.82rem;letter-spacing:.1em;text-transform:uppercase;text-align:left;padding:.85rem 1.1rem}
.nv-table thead th:first-child{width:42%}
.nv-table tbody tr{background:#fff;transition:background .15s}
.dark .nv-table tbody tr{background:#1e293b}
.nv-table tbody tr:nth-child(even){background:#f8faff}
.dark .nv-table tbody tr:nth-child(even){background:#172033}
.nv-table tbody tr:hover{background:#eef2ff}
.dark .nv-table tbody tr:hover{background:#312e5c}
.nv-table td{padding:.7rem 1.1rem;border-top:1px solid #e2e8f0;vertical-align:middle;font-size:.98rem}
.dark .nv-table td{border-top-color:#334155}
.nv-word{display:flex;align-items:center;gap:.6rem;font-weight:800;color:#1e293b}
.dark .nv-word{color:#e2e8f0}
.nv-speak{display:inline-flex;height:2rem;width:2rem;flex:0 0 auto;align-items:center;justify-content:center;border:none;border-radius:9999px;cursor:pointer;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);box-shadow:0 6px 14px -6px rgb(79 70 229 / 65%);transition:transform .12s,filter .12s}
.nv-speak:hover{transform:scale(1.08);filter:brightness(1.08)}
.nv-speak:active{transform:scale(.94)}
.nv-speak svg{height:1rem;width:1rem}
.nv-speak.playing{animation:nv-pulse 1s ease-in-out infinite}
@keyframes nv-pulse{0%,100%{box-shadow:0 0 0 0 rgb(79 70 229 / 55%)}50%{box-shadow:0 0 0 8px rgb(79 70 229 / 0%)}}
.nv-meaning{color:#334155}
.dark .nv-meaning{color:#cbd5e1}
.nv-foot{display:flex;flex-wrap:wrap;align-items:center;gap:.75rem;margin-top:1.25rem}
.nv-playall{display:inline-flex;align-items:center;gap:.55rem;padding:.7rem 1.35rem;border:none;border-radius:9999px;font-weight:800;font-size:.95rem;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);cursor:pointer;box-shadow:0 10px 24px -8px rgb(79 70 229 / 60%);transition:transform .12s,filter .12s}
.nv-playall:hover{transform:translateY(-2px);filter:brightness(1.06)}
.nv-playall:active{transform:scale(.97)}
.nv-playall svg{height:1.05rem;width:1.05rem}
.nv-hint{font-size:.85rem;font-weight:600;color:#64748b}
.dark .nv-hint{color:#94a3b8}
</style>
<div class="nv-wrap">
  <p class="nv-lead">
    <span class="nv-dot" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/></svg></span>
    Tap the speaker to hear each word. Listen and repeat.
  </p>
  <table class="nv-table">
    <thead><tr><th>Word / Phrase</th><th>Meaning</th></tr></thead>
    <tbody>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="undercooked" aria-label="Listen to undercooked"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>undercooked</span></td><td class="nv-meaning">not cooked enough</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="dish" aria-label="Listen to dish"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>dish</span></td><td class="nv-meaning">a type of prepared food</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="kitchen" aria-label="Listen to kitchen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>kitchen</span></td><td class="nv-meaning">the place where food is cooked</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="chef" aria-label="Listen to chef"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>chef</span></td><td class="nv-meaning">the main cook in a restaurant</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="patience" aria-label="Listen to patience"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>patience</span></td><td class="nv-meaning">waiting calmly</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="offer" aria-label="Listen to offer"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>offer</span></td><td class="nv-meaning">to give something</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="free drink" aria-label="Listen to free drink"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>free drink</span></td><td class="nv-meaning">a drink with no cost</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="bill" aria-label="Listen to bill"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>bill</span></td><td class="nv-meaning">the paper showing the total cost</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="remove from the bill" aria-label="Listen to remove from the bill"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>remove from the bill</span></td><td class="nv-meaning">not charge money for something</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="make sure" aria-label="Listen to make sure"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>make sure</span></td><td class="nv-meaning">check carefully</td></tr>
    </tbody>
  </table>
  <div class="nv-foot">
    <button type="button" id="nvPlayAll" class="nv-playall">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
      Play all words
    </button>
    <span class="nv-hint">Tap the speaker to hear each word.</span>
  </div>
</div>
<script>
(function(){
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.nv-speak'));
  var playAll = document.getElementById('nvPlayAll');
  var current = null;
  function slug(text){ return String(text).toLowerCase().replace(/\\s+/g, '-'); }
  function srcFor(text){ return 'audio/' + slug(text) + '.mp3'; }
  function stop(){
    if(current){ current.pause(); current.currentTime = 0; current = null; }
    buttons.forEach(function(b){ b.classList.remove('playing'); });
  }
  function play(text, btn, onDone){
    stop();
    var a = new Audio(srcFor(text));
    current = a;
    if(btn) btn.classList.add('playing');
    a.addEventListener('ended', function(){
      if(btn) btn.classList.remove('playing');
      if(current === a) current = null;
      if(onDone) onDone();
    });
    a.addEventListener('error', function(){
      if(btn) btn.classList.remove('playing');
      if(current === a) current = null;
      if(onDone) onDone();
    });
    a.play();
  }
  buttons.forEach(function(b){
    b.addEventListener('click', function(){ play(b.dataset.say, b); });
  });
  if(playAll){
    playAll.addEventListener('click', function(){
      var i = 0;
      function next(){
        if(i >= buttons.length){ stop(); return; }
        var b = buttons[i++];
        play(b.dataset.say, b, function(){ setTimeout(next, 350); });
      }
      next();
    });
  }
})();
</script>
</div>
            </div>
        </div>
    </div>
</div>
</body>
</html>
`,
  /* Slide 5 */
  `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boston English Center</title>

    <link rel="preload" as="style" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <link rel="stylesheet" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <script src="https://bostonenglishcenter.com/template/core/dark-tailwind-storage.min.js"></script>
    <style>
        .bec-slide { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
        .bec-slide .kicker { display:inline-block; margin-bottom:.75rem; padding:.35rem .85rem; border-radius:9999px;
            font-size:.72rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:#fff;
            background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb); }
        .bec-slide h1 { margin:0 0 1.25rem; font-size:clamp(1.6rem,4vw,2.6rem); font-weight:900; line-height:1.1;
            letter-spacing:-.03em; background:linear-gradient(135deg,#4f46e5,#3b82f6); -webkit-background-clip:text;
            background-clip:text; color:transparent; }
        .bec-slide .lead { font-size:1.15rem; font-weight:700; color:#334155; }
        .bec-slide ul, .bec-slide ol { padding-inline-start:1.5rem; }
        .bec-slide li { margin:.4rem 0; line-height:1.6; }
        .bec-slide ul { list-style:disc; } .bec-slide ol { list-style:decimal; }
        .bec-slide li::marker { color:#4f46e5; font-weight:800; }
        .bec-slide table { width:100%; border-collapse:collapse; margin-top:.5rem; font-size:1rem; }
        .bec-slide th, .bec-slide td { border:1px solid #e2e8f0; padding:.55rem .75rem; text-align:left; vertical-align:top; }
        .bec-slide th { background:#eef2ff; font-weight:800; color:#3730a3; }
        .bec-slide .dialogue p { margin:.35rem 0; line-height:1.55; }
        .bec-slide .dialogue b { color:#4338ca; }
        .bec-slide .note { margin-top:1rem; font-style:italic; color:#64748b; }
        .dark .bec-slide .lead { color:#e2e8f0; }
        .dark .bec-slide th, .dark .bec-slide td { border-color:#475569; }
        .dark .bec-slide th { background:#312e5c; color:#c7d2fe; }
        .dark .bec-slide .dialogue b { color:#a5b4fc; }
        .dark .bec-slide .note { color:#94a3b8; }
    </style>

</head>
<body class="h-full overflow-x-hidden">
<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
    <div class="relative z-10">
        <div class="relative min-h-[100dvh] w-full overflow-x-hidden overflow-y-auto">
            <div class="bec-slide mx-auto flex min-h-[100dvh] w-full max-w-[900px] flex-col justify-center gap-4 px-6 py-10">
                <span class="kicker">Practice 2</span>
                <h1>Watch again &amp; do the quiz</h1>
                <div class="bec-slide-body">
<style>
.qz-wrap{margin-top:.5rem}
.qz-lead{display:flex;align-items:center;gap:.6rem;margin:0 0 1.1rem;font-size:1.02rem;font-weight:700;color:#475569}
.dark .qz-lead{color:#cbd5e1}
.qz-lead .qz-dot{display:inline-flex;height:1.9rem;width:1.9rem;flex:0 0 auto;align-items:center;justify-content:center;border-radius:9999px;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);color:#fff;box-shadow:0 6px 16px -6px rgb(79 70 229 / 60%)}
.qz-lead .qz-dot svg{height:1.05rem;width:1.05rem}
.qz-sec{margin:1.4rem 0 .7rem;font-size:.78rem;font-weight:900;letter-spacing:.14em;text-transform:uppercase;color:#4f46e5}
.dark .qz-sec{color:#a5b4fc}
.qz-card{background:#fff;border:1px solid #e2e8f0;border-radius:1rem;padding:1rem 1.1rem;margin-bottom:.85rem;box-shadow:0 12px 30px -22px rgb(79 70 229 / 55%);transition:border-color .15s,box-shadow .15s}
.dark .qz-card{background:#1e293b;border-color:#334155;box-shadow:0 12px 30px -22px rgb(0 0 0 / 60%)}
.qz-card.correct{border-color:#22c55e;box-shadow:0 0 0 2px rgb(34 197 94 / 25%)}
.qz-card.wrong{border-color:#ef4444;box-shadow:0 0 0 2px rgb(239 68 68 / 25%)}
.qz-q{display:flex;gap:.6rem;font-weight:800;color:#1e293b;font-size:1rem;line-height:1.4;margin-bottom:.75rem}
.dark .qz-q{color:#e2e8f0}
.qz-num{display:inline-flex;height:1.6rem;width:1.6rem;flex:0 0 auto;align-items:center;justify-content:center;border-radius:.55rem;font-size:.8rem;font-weight:900;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb)}
.qz-opts{display:flex;flex-direction:column;gap:.5rem}
.qz-opt{display:flex;align-items:center;gap:.65rem;padding:.6rem .8rem;border:1.5px solid #e2e8f0;border-radius:.7rem;background:#f8faff;cursor:pointer;font-size:.95rem;font-weight:600;color:#334155;text-align:left;transition:all .13s}
.dark .qz-opt{background:#172033;border-color:#334155;color:#cbd5e1}
.qz-opt:hover{border-color:#818cf8;background:#eef2ff}
.dark .qz-opt:hover{background:#312e5c}
.qz-opt .qz-key{display:inline-flex;height:1.5rem;width:1.5rem;flex:0 0 auto;align-items:center;justify-content:center;border-radius:9999px;font-size:.78rem;font-weight:900;background:#e0e7ff;color:#4338ca}
.dark .qz-opt .qz-key{background:#312e5c;color:#c7d2fe}
.qz-opt.sel{border-color:#6366f1;background:#eef2ff}
.qz-opt.ok{border-color:#22c55e;background:#dcfce7;color:#166534}
.dark .qz-opt.ok{background:#14532d;color:#bbf7d0}
.qz-opt.no{border-color:#ef4444;background:#fee2e2;color:#991b1b}
.dark .qz-opt.no{background:#7f1d1d;color:#fecaca}
.qz-opt.ok .qz-key{background:#22c55e;color:#fff}
.qz-opt.no .qz-key{background:#ef4444;color:#fff}
.qz-opt[disabled]{cursor:default}
.qz-fill{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem}
.qz-input{flex:1 1 180px;min-width:140px;padding:.6rem .8rem;border:1.5px solid #e2e8f0;border-radius:.7rem;font-size:.95rem;font-weight:600;color:#1e293b;background:#f8faff;outline:none;transition:border-color .13s}
.dark .qz-input{background:#172033;border-color:#334155;color:#e2e8f0}
.qz-input:focus{border-color:#6366f1}
.qz-input.ok{border-color:#22c55e;background:#dcfce7;color:#166534}
.dark .qz-input.ok{background:#14532d;color:#bbf7d0}
.qz-input.no{border-color:#ef4444;background:#fee2e2;color:#991b1b}
.dark .qz-input.no{background:#7f1d1d;color:#fecaca}
.qz-check{padding:.6rem 1.1rem;border:none;border-radius:.7rem;font-weight:800;font-size:.9rem;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);cursor:pointer;box-shadow:0 8px 18px -8px rgb(79 70 229 / 60%);transition:transform .12s,filter .12s}
.qz-check:hover{transform:translateY(-1px);filter:brightness(1.06)}
.qz-check:active{transform:scale(.97)}
.qz-tf{display:flex;gap:.6rem}
.qz-tf .qz-opt{flex:1 1 0;justify-content:center}
.qz-fb{margin-top:.7rem;font-size:.88rem;font-weight:800;display:none}
.qz-fb.show{display:block}
.qz-fb.good{color:#16a34a}
.qz-fb.bad{color:#dc2626}
.qz-foot{display:flex;flex-wrap:wrap;align-items:center;gap:.75rem;margin-top:1.4rem}
.qz-reset{padding:.7rem 1.35rem;border:1.5px solid #c7d2fe;border-radius:9999px;font-weight:800;font-size:.92rem;color:#4338ca;background:#eef2ff;cursor:pointer;transition:transform .12s,background .12s}
.dark .qz-reset{background:#312e5c;border-color:#4338ca;color:#c7d2fe}
.qz-reset:hover{transform:translateY(-1px)}
.qz-score{font-size:.95rem;font-weight:900;color:#4f46e5}
.dark .qz-score{color:#a5b4fc}
</style>
<div class="qz-wrap">
  <p class="qz-lead">
    <span class="qz-dot" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg></span>
    Choose the correct answer. You get instant feedback.
  </p>

  <p class="qz-sec">Multiple choice</p>

  <div class="qz-card" data-q>
    <div class="qz-q"><span class="qz-num">1</span><span>What was wrong with the pasta?</span></div>
    <div class="qz-opts">
      <button type="button" class="qz-opt" data-ok="0"><span class="qz-key">a</span>It was too spicy</button>
      <button type="button" class="qz-opt" data-ok="1"><span class="qz-key">b</span>It was cold</button>
      <button type="button" class="qz-opt" data-ok="0"><span class="qz-key">c</span>It was expensive</button>
    </div>
    <div class="qz-fb"></div>
  </div>

  <div class="qz-card" data-q>
    <div class="qz-q"><span class="qz-num">2</span><span>What did the waiter offer the customer?</span></div>
    <div class="qz-opts">
      <button type="button" class="qz-opt" data-ok="0"><span class="qz-key">a</span>A dessert</button>
      <button type="button" class="qz-opt" data-ok="1"><span class="qz-key">b</span>A free drink</button>
      <button type="button" class="qz-opt" data-ok="0"><span class="qz-key">c</span>Another table</button>
    </div>
    <div class="qz-fb"></div>
  </div>

  <div class="qz-card" data-q>
    <div class="qz-q"><span class="qz-num">3</span><span>What happened at the end?</span></div>
    <div class="qz-opts">
      <button type="button" class="qz-opt" data-ok="0"><span class="qz-key">a</span>The customer left angry</button>
      <button type="button" class="qz-opt" data-ok="0"><span class="qz-key">b</span>The food stayed cold</button>
      <button type="button" class="qz-opt" data-ok="1"><span class="qz-key">c</span>The restaurant removed the dish from the bill</button>
    </div>
    <div class="qz-fb"></div>
  </div>

  <p class="qz-sec">Complete the sentences</p>

  <div class="qz-card" data-fill data-answer="cold">
    <div class="qz-q"><span class="qz-num">4</span><span>The chicken pasta was __________.</span></div>
    <div class="qz-fill">
      <input type="text" class="qz-input" placeholder="Type your answer…" aria-label="Answer for question 4">
      <button type="button" class="qz-check">Check</button>
    </div>
    <div class="qz-fb"></div>
  </div>

  <div class="qz-card" data-fill data-answer="drink">
    <div class="qz-q"><span class="qz-num">5</span><span>The waiter offered a free __________.</span></div>
    <div class="qz-fill">
      <input type="text" class="qz-input" placeholder="Type your answer…" aria-label="Answer for question 5">
      <button type="button" class="qz-check">Check</button>
    </div>
    <div class="qz-fb"></div>
  </div>

  <p class="qz-sec">True or False</p>

  <div class="qz-card" data-q>
    <div class="qz-q"><span class="qz-num">6</span><span>The customer asked for a different dish.</span></div>
    <div class="qz-tf">
      <button type="button" class="qz-opt" data-ok="0">True</button>
      <button type="button" class="qz-opt" data-ok="1">False</button>
    </div>
    <div class="qz-fb"></div>
  </div>

  <div class="qz-card" data-q>
    <div class="qz-q"><span class="qz-num">7</span><span>The waiter listened politely and solved the problem.</span></div>
    <div class="qz-tf">
      <button type="button" class="qz-opt" data-ok="1">True</button>
      <button type="button" class="qz-opt" data-ok="0">False</button>
    </div>
    <div class="qz-fb"></div>
  </div>

  <div class="qz-foot">
    <button type="button" id="qzReset" class="qz-reset">Reset quiz</button>
    <span class="qz-score" id="qzScore">Score: 0 / 7</span>
  </div>
</div>
<script>
(function(){
  var total = 7, score = 0, answered = {};
  var scoreEl = document.getElementById('qzScore');
  function updateScore(){ if(scoreEl) scoreEl.textContent = 'Score: ' + score + ' / ' + total; }
  function fb(card, ok, msg){
    var f = card.querySelector('.qz-fb');
    if(!f) return;
    f.textContent = msg;
    f.className = 'qz-fb show ' + (ok ? 'good' : 'bad');
  }
  // multiple choice + true/false
  document.querySelectorAll('.qz-card[data-q]').forEach(function(card, idx){
    var opts = card.querySelectorAll('.qz-opt');
    opts.forEach(function(btn){
      btn.addEventListener('click', function(){
        if(card.dataset.done) return;
        card.dataset.done = '1';
        var ok = btn.dataset.ok === '1';
        opts.forEach(function(o){
          o.disabled = true;
          if(o.dataset.ok === '1') o.classList.add('ok');
        });
        if(!ok) btn.classList.add('no');
        card.classList.add(ok ? 'correct' : 'wrong');
        if(ok){ score++; fb(card, true, 'Correct!'); }
        else { fb(card, false, 'Not quite — the correct answer is highlighted.'); }
        updateScore();
      });
    });
  });
  // fill in the blank
  document.querySelectorAll('.qz-card[data-fill]').forEach(function(card){
    var input = card.querySelector('.qz-input');
    var check = card.querySelector('.qz-check');
    function norm(s){ return (s||'').toLowerCase().trim().replace(/[.!?]+$/, ''); }
    function doCheck(){
      if(card.dataset.done) return;
      var ok = norm(input.value) === norm(card.dataset.answer);
      card.dataset.done = '1';
      input.disabled = true; check.disabled = true;
      input.classList.add(ok ? 'ok' : 'no');
      card.classList.add(ok ? 'correct' : 'wrong');
      if(ok){ score++; fb(card, true, 'Correct!'); }
      else { fb(card, false, 'Answer: ' + card.dataset.answer); }
      updateScore();
    }
    check.addEventListener('click', doCheck);
    input.addEventListener('keydown', function(e){ if(e.key === 'Enter') doCheck(); });
  });
  var reset = document.getElementById('qzReset');
  if(reset){
    reset.addEventListener('click', function(){
      score = 0; updateScore();
      document.querySelectorAll('.qz-card').forEach(function(card){
        delete card.dataset.done;
        card.classList.remove('correct','wrong');
        var f = card.querySelector('.qz-fb'); if(f){ f.className = 'qz-fb'; f.textContent = ''; }
        card.querySelectorAll('.qz-opt').forEach(function(o){ o.disabled = false; o.classList.remove('ok','no','sel'); });
        var inp = card.querySelector('.qz-input');
        if(inp){ inp.disabled = false; inp.value = ''; inp.classList.remove('ok','no'); }
        var chk = card.querySelector('.qz-check'); if(chk) chk.disabled = false;
      });
    });
  }
  updateScore();
})();
</script>
</div>
            </div>
        </div>
    </div>
</div>
</body>
</html>
`,
  /* Slide 6 */
  `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boston English Center</title>

    <link rel="preload" as="style" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <link rel="stylesheet" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <script src="https://bostonenglishcenter.com/template/core/dark-tailwind-storage.min.js"></script>
    <style>
        .bec-slide { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
        .bec-slide .kicker { display:inline-block; margin-bottom:.75rem; padding:.35rem .85rem; border-radius:9999px;
            font-size:.72rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:#fff;
            background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb); }
        .bec-slide h1 { margin:0 0 1.25rem; font-size:clamp(1.6rem,4vw,2.6rem); font-weight:900; line-height:1.1;
            letter-spacing:-.03em; background:linear-gradient(135deg,#4f46e5,#3b82f6); -webkit-background-clip:text;
            background-clip:text; color:transparent; }
        .bec-slide .lead { font-size:1.15rem; font-weight:700; color:#334155; }
        .bec-slide .note { margin-top:1rem; font-style:italic; color:#64748b; }
        .dark .bec-slide .lead { color:#e2e8f0; }
        .dark .bec-slide .note { color:#94a3b8; }

        /* Matching quiz */
        .match-wrap { position:relative; margin-top:.5rem; }
        .match-grid { display:grid; grid-template-columns:1fr 1fr; gap:1rem 5rem; position:relative; z-index:2; }
        .match-col { display:flex; flex-direction:column; gap:.75rem; }
        .match-item { position:relative; display:flex; align-items:center; gap:.6rem; padding:.7rem .9rem;
            border:2px solid #e2e8f0; border-radius:.85rem; background:#fff; cursor:pointer;
            font-size:1rem; font-weight:700; color:#1e293b; transition:all .15s ease; user-select:none; }
        .match-item:hover { border-color:#a5b4fc; transform:translateY(-1px); }
        .match-item .dot { width:.7rem; height:.7rem; border-radius:9999px; background:#cbd5e1; flex:0 0 auto; transition:background .15s; }
        .match-item.selected { border-color:#4f46e5; box-shadow:0 0 0 3px rgba(79,70,229,.18); }
        .match-item.selected .dot { background:#4f46e5; }
        .match-item.matched { border-color:#10b981; background:#ecfdf5; }
        .match-item.matched .dot { background:#10b981; }
        .match-item.wrong { border-color:#ef4444; background:#fef2f2; animation:shake .3s; }
        .match-item.wrong .dot { background:#ef4444; }
        .match-item.revealed { border-color:#f59e0b; background:#fffbeb; }
        .match-item.revealed .dot { background:#f59e0b; }
        .match-item .badge { margin-left:auto; font-size:.72rem; font-weight:900; color:#64748b; }
        .match-item.matched .badge { color:#059669; }
        @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-4px)} 75%{transform:translateX(4px)} }
        .match-svg { position:absolute; inset:0; width:100%; height:100%; z-index:1; pointer-events:none; overflow:visible; }
        .match-svg line { stroke-width:3; stroke-linecap:round; }
        .match-actions { display:flex; flex-wrap:wrap; gap:.6rem; margin-top:1.25rem; }
        .match-btn { padding:.6rem 1.1rem; border-radius:.75rem; font-weight:800; font-size:.9rem; cursor:pointer;
            border:2px solid transparent; transition:all .15s; }
        .match-btn.primary { background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb); color:#fff; }
        .match-btn.primary:hover { filter:brightness(1.08); }
        .match-btn.ghost { background:#fff; border-color:#e2e8f0; color:#334155; }
        .match-btn.ghost:hover { border-color:#a5b4fc; }
        .match-status { margin-top:.9rem; font-weight:800; font-size:.95rem; min-height:1.4rem; }
        .match-status.ok { color:#059669; }
        .match-status.err { color:#dc2626; }
        .dark .match-item { background:#1e293b; border-color:#334155; color:#e2e8f0; }
        .dark .match-item.matched { background:#064e3b; border-color:#10b981; }
        .dark .match-item.wrong { background:#450a0a; border-color:#ef4444; }
        .dark .match-item.revealed { background:#451a03; border-color:#f59e0b; }
        .dark .match-btn.ghost { background:#1e293b; border-color:#334155; color:#e2e8f0; }
    </style>

</head>
<body class="h-full overflow-x-hidden">
<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
    <div class="relative z-10">
        <div class="relative min-h-[100dvh] w-full overflow-x-hidden overflow-y-auto">
            <div class="bec-slide mx-auto flex min-h-[100dvh] w-full max-w-[900px] flex-col justify-center gap-4 px-6 py-10">
                <span class="kicker">Practice 2</span>
                <h1>Match the words with their definitions</h1>
                <p class="lead">Tap a word on the left, then tap its definition on the right to draw a line.</p>

                <div class="match-wrap">
                    <svg class="match-svg" id="matchSvg"></svg>
                    <div class="match-grid">
                        <div class="match-col" id="colLeft"></div>
                        <div class="match-col" id="colRight"></div>
                    </div>
                </div>

                <div class="match-actions">
                    <button class="match-btn primary" id="revealBtn" type="button">Reveal answers</button>
                    <button class="match-btn ghost" id="resetBtn" type="button">Reset</button>
                </div>
                <div class="match-status" id="matchStatus"></div>
            </div>
        </div>
    </div>
</div>

<script>
(function () {
    var PAIRS = [
        { id: 'undercooked', word: 'undercooked', def: 'not cooked enough' },
        { id: 'chef',        word: 'chef',        def: 'the main cook in a restaurant' },
        { id: 'patience',    word: 'patience',    def: 'waiting calmly' },
        { id: 'offer',       word: 'offer',       def: 'to give something' },
        { id: 'bill',        word: 'bill',        def: 'the paper showing the total cost' }
    ];
    var LETTERS = ['a', 'b', 'c', 'd', 'e'];

    var colLeft = document.getElementById('colLeft');
    var colRight = document.getElementById('colRight');
    var svg = document.getElementById('matchSvg');
    var status = document.getElementById('matchStatus');

    var selectedLeft = null;
    var matches = {};   // leftId -> rightId
    var revealed = false;

    // Shuffle the definitions so the order is not the answer key.
    var rightOrder = PAIRS.map(function (p) { return p; });
    for (var i = rightOrder.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = rightOrder[i]; rightOrder[i] = rightOrder[j]; rightOrder[j] = t;
    }

    function makeItem(text, side, id, badge) {
        var el = document.createElement('div');
        el.className = 'match-item';
        el.dataset.side = side;
        el.dataset.id = id;
        el.innerHTML = '<span class="dot"></span><span class="label">' + text + '</span>' +
            (badge ? '<span class="badge">' + badge + '</span>' : '');
        el.addEventListener('click', function () { onItemClick(el); });
        return el;
    }

    PAIRS.forEach(function (p) {
        colLeft.appendChild(makeItem(p.word, 'left', p.id, ''));
    });
    rightOrder.forEach(function (p, idx) {
        colRight.appendChild(makeItem(p.def, 'right', p.id, LETTERS[idx] + '.'));
    });

    function onItemClick(el) {
        if (revealed) return;
        var side = el.dataset.side;
        if (side === 'left') {
            if (el.classList.contains('matched')) return;
            if (selectedLeft) selectedLeft.classList.remove('selected');
            selectedLeft = el;
            el.classList.add('selected');
        } else {
            if (!selectedLeft) {
                status.textContent = 'Pick a word on the left first.';
                status.className = 'match-status err';
                return;
            }
            if (el.classList.contains('matched')) return;
            var leftId = selectedLeft.dataset.id;
            var rightId = el.dataset.id;
            if (leftId === rightId) {
                matches[leftId] = rightId;
                selectedLeft.classList.remove('selected');
                selectedLeft.classList.add('matched');
                el.classList.add('matched');
                selectedLeft = null;
                status.textContent = '';
                status.className = 'match-status';
                drawLines();
                checkComplete();
            } else {
                el.classList.add('wrong');
                selectedLeft.classList.add('wrong');
                var badLeft = selectedLeft;
                setTimeout(function () {
                    el.classList.remove('wrong');
                    badLeft.classList.remove('wrong');
                }, 500);
                status.textContent = 'Not quite — try again.';
                status.className = 'match-status err';
            }
        }
    }

    function drawLines() {
        svg.innerHTML = '';
        var svgRect = svg.getBoundingClientRect();
        Object.keys(matches).forEach(function (leftId) {
            var l = colLeft.querySelector('[data-id="' + leftId + '"]');
            var r = colRight.querySelector('[data-id="' + matches[leftId] + '"]');
            if (!l || !r) return;
            var lr = l.getBoundingClientRect();
            var rr = r.getBoundingClientRect();
            var line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', lr.right - svgRect.left);
            line.setAttribute('y1', lr.top + lr.height / 2 - svgRect.top);
            line.setAttribute('x2', rr.left - svgRect.left);
            line.setAttribute('y2', rr.top + rr.height / 2 - svgRect.top);
            line.setAttribute('stroke', '#10b981');
            svg.appendChild(line);
        });
    }

    function checkComplete() {
        if (Object.keys(matches).length === PAIRS.length) {
            status.textContent = 'All matched — well done!';
            status.className = 'match-status ok';
        }
    }

    document.getElementById('revealBtn').addEventListener('click', function () {
        revealed = true;
        matches = {};
        PAIRS.forEach(function (p) { matches[p.id] = p.id; });
        colLeft.querySelectorAll('.match-item').forEach(function (el) {
            el.classList.remove('selected', 'wrong');
            el.classList.add('revealed');
        });
        colRight.querySelectorAll('.match-item').forEach(function (el) {
            el.classList.remove('selected', 'wrong');
            el.classList.add('revealed');
        });
        drawLines();
        status.textContent = 'Answers revealed.';
        status.className = 'match-status';
    });

    document.getElementById('resetBtn').addEventListener('click', function () {
        revealed = false;
        matches = {};
        selectedLeft = null;
        colLeft.querySelectorAll('.match-item').forEach(function (el) {
            el.classList.remove('selected', 'matched', 'wrong', 'revealed');
        });
        colRight.querySelectorAll('.match-item').forEach(function (el) {
            el.classList.remove('selected', 'matched', 'wrong', 'revealed');
        });
        svg.innerHTML = '';
        status.textContent = '';
        status.className = 'match-status';
    });

    window.addEventListener('resize', drawLines);
})();
</script>
</body>
</html>
`,
/* Slide 7 */
  `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boston English Center</title>

    <link rel="preload" as="style" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <link rel="stylesheet" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <script src="https://bostonenglishcenter.com/template/core/dark-tailwind-storage.min.js"></script>
    <style>
        .bec-slide { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
        .bec-slide .kicker { display:inline-block; margin-bottom:.75rem; padding:.35rem .85rem; border-radius:9999px;
            font-size:.72rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:#fff;
            background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb); }
        .bec-slide h1 { margin:0 0 1.25rem; font-size:clamp(1.6rem,4vw,2.6rem); font-weight:900; line-height:1.1;
            letter-spacing:-.03em; background:linear-gradient(135deg,#4f46e5,#3b82f6); -webkit-background-clip:text;
            background-clip:text; color:transparent; }
        .bec-slide .lead { font-size:1.15rem; font-weight:700; color:#334155; }
        .bec-slide .dialogue p { margin:.35rem 0; line-height:1.55; }
        .bec-slide .dialogue b { color:#4338ca; }
        .bec-slide .note { margin-top:1rem; font-style:italic; color:#64748b; }
        .dark .bec-slide .lead { color:#e2e8f0; }
        .dark .bec-slide .dialogue b { color:#a5b4fc; }
        .dark .bec-slide .note { color:#94a3b8; }

        /* Video + dialogue layout */
        .rp-grid { display:grid; grid-template-columns:minmax(0,420px) minmax(0,1fr); gap:2rem; align-items:stretch; margin-top:.5rem; }
        @media (max-width:640px) { .rp-grid { grid-template-columns:1fr; gap:1.5rem; } }

        .rp-video-card { position:sticky; top:1rem; display:flex; flex-direction:column; }
        .rp-phone { position:relative; width:100%; flex:1 1 auto; min-height:420px; border-radius:1.5rem; overflow:hidden;
            background:#0f172a; box-shadow:0 20px 45px -12px rgba(79,70,229,.45), 0 0 0 1px rgba(148,163,184,.25);
            border:6px solid #1e293b; }
        .rp-phone iframe { position:absolute; inset:0; width:100%; height:100%; border:0; }
        .rp-video-label { display:flex; align-items:center; gap:.5rem; margin-top:.85rem; font-size:.85rem;
            font-weight:800; color:#4f46e5; }
        .rp-video-label .dot { width:.55rem; height:.55rem; border-radius:9999px; background:#ef4444;
            box-shadow:0 0 0 4px rgba(239,68,68,.18); animation:pulse 1.6s infinite; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.35} }
        .dark .rp-video-label { color:#a5b4fc; }

        .rp-dialogue-card { background:#fff; border:1px solid #e2e8f0; border-radius:1.25rem; padding:1.25rem 1.4rem;
            box-shadow:0 10px 30px -18px rgba(15,23,42,.25); }
        .dark .rp-dialogue-card { background:#1e293b; border-color:#334155; }
        .rp-dialogue-card .dialogue p { padding:.5rem .7rem; border-radius:.6rem; border-left:4px solid transparent; }
        .rp-dialogue-card .dialogue p.cust { background:#eef2ff; border-left-color:#4f46e5; }
        .rp-dialogue-card .dialogue p.wait { background:#ecfdf5; border-left-color:#10b981; }
        .dark .rp-dialogue-card .dialogue p.cust { background:#312e5c; }
        .dark .rp-dialogue-card .dialogue p.wait { background:#0f3d33; }
        .rp-dialogue-card .dialogue p.cust b { color:#4338ca; }
        .rp-dialogue-card .dialogue p.wait b { color:#047857; }
        .dark .rp-dialogue-card .dialogue p.cust b { color:#a5b4fc; }
        .dark .rp-dialogue-card .dialogue p.wait b { color:#6ee7b7; }
    </style>

</head>
<body class="h-full overflow-x-hidden">
<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
    <div class="relative z-10">
        <div class="relative min-h-[100dvh] w-full overflow-x-hidden overflow-y-auto">
            <div class="bec-slide mx-auto flex min-h-[100dvh] w-full max-w-[1000px] flex-col justify-center gap-4 px-6 py-10">
                <span class="kicker">Handling Complaints About Food Orders</span>
                <h1>Restaurant Problems</h1>
                <p class="lead">Watch the video, then read and role-play the dialogue.</p>

                <div class="rp-grid">
                    <div class="rp-video-card">
                        <div class="rp-phone">
                            <iframe src="https://www.youtube.com/embed/sHpARrjhGj4?rel=0&amp;modestbranding=1&amp;playsinline=1"
                                title="Restaurant problems video"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowfullscreen></iframe>
                        </div>
                        <div class="rp-video-label"><span class="dot"></span> Watch the video</div>
                    </div>

                    <div class="rp-dialogue-card">
                        <div class="dialogue">
<p class="cust"><b>A &ndash; Customer:</b> Excuse me. I think there&rsquo;s a mistake with my order.</p>
<p class="wait"><b>B &ndash; Waiter:</b> I&rsquo;m sorry about that. What seems to be the problem?</p>
<p class="cust"><b>A &ndash; Customer:</b> I ordered the chicken sandwich, but this looks like beef.</p>
<p class="wait"><b>B &ndash; Waiter:</b> Let me check your order. You&rsquo;re right. That is beef. I apologize.</p>
<p class="cust"><b>A &ndash; Customer:</b> It&rsquo;s okay. Can I please get the chicken sandwich instead?</p>
<p class="wait"><b>B &ndash; Waiter:</b> Of course. I&rsquo;ll take this back and bring the correct one right away.</p>
<p class="cust"><b>A &ndash; Customer:</b> Also, could I get some extra napkins, please?</p>
<p class="wait"><b>B &ndash; Waiter:</b> Sure. I&rsquo;ll bring napkins with your sandwich.</p>
<p class="cust"><b>A &ndash; Customer:</b> Is the chicken sandwich spicy?</p>
<p class="wait"><b>B &ndash; Waiter:</b> No, it&rsquo;s not spicy. It&rsquo;s made with a mild sauce.</p>
<p class="cust"><b>A &ndash; Customer:</b> That sounds good. I&rsquo;m looking forward to it.</p>
                        </div>
                        <button type="button" class="tts-play" data-dialogue="slide7-wrong-order" data-text="Customer: Excuse me. I think there's a mistake with my order. Waiter: I'm sorry about that. What seems to be the problem? Customer: I ordered the chicken sandwich, but this looks like beef. Waiter: Let me check your order. You're right. That is beef. I apologize. Customer: It's okay. Can I please get the chicken sandwich instead? Waiter: Of course. I'll take this back and bring the correct one right away. Customer: Also, could I get some extra napkins, please? Waiter: Sure. I'll bring napkins with your sandwich. Customer: Is the chicken sandwich spicy? Waiter: No, it's not spicy. It's made with a mild sauce. Customer: That sounds good. I'm looking forward to it.">
                            <svg class="tts-ico-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                            <svg class="tts-ico-stop" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>
                            <span class="tts-label">Listen to the dialogue</span>
                        </button>
                        <p class="note">After watching the video, practise reading it and role-play it.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
</body>
</html>
`,
/* Slide 8 */
  `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boston English Center</title>

    <link rel="preload" as="style" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <link rel="stylesheet" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <script src="https://bostonenglishcenter.com/template/core/dark-tailwind-storage.min.js"></script>
    <style>
        .bec-slide { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
        .bec-slide .kicker { display:inline-block; margin-bottom:.75rem; padding:.35rem .85rem; border-radius:9999px;
            font-size:.72rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:#fff;
            background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb); }
        .bec-slide h1 { margin:0 0 1.25rem; font-size:clamp(1.6rem,4vw,2.6rem); font-weight:900; line-height:1.1;
            letter-spacing:-.03em; background:linear-gradient(135deg,#4f46e5,#3b82f6); -webkit-background-clip:text;
            background-clip:text; color:transparent; }
        .bec-slide .lead { font-size:1.15rem; font-weight:700; color:#334155; }
        .dark .bec-slide .lead { color:#e2e8f0; }

        /* Listening layout */
        .ls-grid { display:flex; flex-direction:column; gap:1.5rem; margin-top:.5rem; }

        .ls-card { background:#fff; border:1px solid #e2e8f0; border-radius:1.25rem; padding:1.25rem 1.4rem;
            box-shadow:0 10px 30px -18px rgba(15,23,42,.25); }
        .dark .ls-card { background:#1e293b; border-color:#334155; }

        .ls-title { margin:0 0 .9rem; font-size:1.15rem; font-weight:900; color:#1e293b; display:flex; align-items:center; gap:.6rem; }
        .dark .ls-title { color:#e2e8f0; }
        .ls-title .ls-head { display:inline-flex; align-items:center; justify-content:center; width:2.1rem; height:2.1rem;
            border-radius:9999px; color:#fff; flex:0 0 auto;
            background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);
            box-shadow:0 8px 18px -8px rgba(79,70,229,.8); }
        .ls-title .ls-head svg { width:1.2rem; height:1.2rem; }

        .ls-dialogue p { padding:.5rem .7rem; border-radius:.6rem; border-left:4px solid transparent; margin:.4rem 0; line-height:1.55; }
        .ls-dialogue p.cust { background:#eef2ff; border-left-color:#4f46e5; }
        .ls-dialogue p.wait { background:#ecfdf5; border-left-color:#10b981; }
        .dark .ls-dialogue p.cust { background:#312e5c; }
        .dark .ls-dialogue p.wait { background:#0f3d33; }
        .ls-dialogue p.cust b { color:#4338ca; }
        .ls-dialogue p.wait b { color:#047857; }
        .dark .ls-dialogue p.cust b { color:#a5b4fc; }
        .dark .ls-dialogue p.wait b { color:#6ee7b7; }

        /* Quiz */
        .ls-q { padding:.85rem 0; border-bottom:1px dashed #e2e8f0; }
        .ls-q:last-child { border-bottom:0; }
        .dark .ls-q { border-color:#334155; }
        .ls-q .q-text { font-weight:800; color:#1e293b; margin:0 0 .55rem; }
        .dark .ls-q .q-text { color:#e2e8f0; }
        .ls-opts { display:flex; flex-direction:column; gap:.4rem; }
        .ls-opt { display:flex; align-items:center; gap:.6rem; padding:.5rem .7rem; border:1.5px solid #e2e8f0;
            border-radius:.7rem; cursor:pointer; font-size:.95rem; color:#334155; transition:border-color .15s, background .15s; }
        .dark .ls-opt { border-color:#475569; color:#cbd5e1; }
        .ls-opt:hover { border-color:#a5b4fc; background:#f5f3ff; }
        .dark .ls-opt:hover { background:#312e5c; }
        .ls-opt input { accent-color:#4f46e5; width:1.05rem; height:1.05rem; }
        .ls-opt.correct { border-color:#10b981; background:#ecfdf5; }
        .dark .ls-opt.correct { background:#0f3d33; }
        .ls-opt.wrong { border-color:#ef4444; background:#fef2f2; }
        .dark .ls-opt.wrong { background:#3f1d1d; }
        .ls-opt .mark { margin-left:auto; font-weight:900; }
        .ls-opt.correct .mark { color:#059669; }
        .ls-opt.wrong .mark { color:#dc2626; }

        .ls-score { margin-top:.9rem; font-weight:800; color:#4f46e5; }
        .dark .ls-score { color:#a5b4fc; }
    </style>

</head>
<body class="h-full overflow-x-hidden">
<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
    <div class="relative z-10">
        <div class="relative min-h-[100dvh] w-full overflow-x-hidden overflow-y-auto">
            <div class="bec-slide mx-auto flex min-h-[100dvh] w-full max-w-[1000px] flex-col justify-center gap-4 px-6 py-10">
                <span class="kicker">Listening</span>
                <h1>Undercooked Steak Surprise</h1>
                <p class="lead">Listen to the dialogue, then choose the correct answer for each question.</p>

                <div class="ls-grid">
                    <div class="ls-card">
                        <h2 class="ls-title">
                            <span class="ls-head" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
                            </span>
                            Listen to the dialogue
                        </h2>
                        <div class="ls-dialogue" id="lsDialogue">
                            <p class="cust"><b>Customer:</b> Excuse me, I ordered my steak medium, but it&rsquo;s almost rare.</p>
                            <p class="wait"><b>Waiter:</b> I apologize for that. Would you like me to have it cooked a bit more?</p>
                            <p class="cust"><b>Customer:</b> Yes, I would appreciate that. Thank you.</p>
                            <p class="wait"><b>Waiter:</b> No problem. I&rsquo;ll take it back to the kitchen right away.</p>
                            <p class="cust"><b>Customer:</b> Thanks. While you&rsquo;re at it, could you also bring me some fresh fries?</p>
                            <p class="wait"><b>Waiter:</b> Certainly, I&rsquo;ll have everything sorted for you as quickly as possible.</p>
                        </div>
                        <button type="button" class="tts-play" data-dialogue="slide8-undercooked-steak" data-text="Customer: Excuse me, I ordered my steak medium, but it's almost rare. Waiter: I apologize for that. Would you like me to have it cooked a bit more? Customer: Yes, I would appreciate that. Thank you. Waiter: No problem. I'll take it back to the kitchen right away. Customer: Thanks. While you're at it, could you also bring me some fresh fries? Waiter: Certainly, I'll have everything sorted for you as quickly as possible.">
                            <svg class="tts-ico-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                            <svg class="tts-ico-stop" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>
                            <span class="tts-label">Listen to the dialogue</span>
                        </button>
                    </div>

                    <div class="ls-card">
                        <h2 class="ls-title">
                            <span class="ls-head" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                            </span>
                            Choose the correct answer
                        </h2>
                        <form id="lsQuiz">
                            <div class="ls-q" data-answer="b">
                                <p class="q-text">1. How did the customer want the steak cooked?</p>
                                <div class="ls-opts">
                                    <label class="ls-opt"><input type="radio" name="q1" value="a"><span>a) Rare</span><span class="mark"></span></label>
                                    <label class="ls-opt"><input type="radio" name="q1" value="b"><span>b) Medium</span><span class="mark"></span></label>
                                    <label class="ls-opt"><input type="radio" name="q1" value="c"><span>c) Well done</span><span class="mark"></span></label>
                                </div>
                            </div>
                            <div class="ls-q" data-answer="c">
                                <p class="q-text">2. What was wrong with the steak?</p>
                                <div class="ls-opts">
                                    <label class="ls-opt"><input type="radio" name="q2" value="a"><span>a) It was cold</span><span class="mark"></span></label>
                                    <label class="ls-opt"><input type="radio" name="q2" value="b"><span>b) It was burned</span><span class="mark"></span></label>
                                    <label class="ls-opt"><input type="radio" name="q2" value="c"><span>c) It was almost rare</span><span class="mark"></span></label>
                                </div>
                            </div>
                            <div class="ls-q" data-answer="b">
                                <p class="q-text">3. What did the waiter do?</p>
                                <div class="ls-opts">
                                    <label class="ls-opt"><input type="radio" name="q3" value="a"><span>a) Ignored the customer</span><span class="mark"></span></label>
                                    <label class="ls-opt"><input type="radio" name="q3" value="b"><span>b) Apologized and offered help</span><span class="mark"></span></label>
                                    <label class="ls-opt"><input type="radio" name="q3" value="c"><span>c) Changed the table</span><span class="mark"></span></label>
                                </div>
                            </div>
                            <div class="ls-q" data-answer="c">
                                <p class="q-text">4. What else did the customer ask for?</p>
                                <div class="ls-opts">
                                    <label class="ls-opt"><input type="radio" name="q4" value="a"><span>a) Salad</span><span class="mark"></span></label>
                                    <label class="ls-opt"><input type="radio" name="q4" value="b"><span>b) Soup</span><span class="mark"></span></label>
                                    <label class="ls-opt"><input type="radio" name="q4" value="c"><span>c) Fresh fries</span><span class="mark"></span></label>
                                </div>
                            </div>
                            <div class="ls-q" data-answer="b">
                                <p class="q-text">5. Where would the waiter take the steak?</p>
                                <div class="ls-opts">
                                    <label class="ls-opt"><input type="radio" name="q5" value="a"><span>a) To the manager</span><span class="mark"></span></label>
                                    <label class="ls-opt"><input type="radio" name="q5" value="b"><span>b) To the kitchen</span><span class="mark"></span></label>
                                    <label class="ls-opt"><input type="radio" name="q5" value="c"><span>c) To another customer</span><span class="mark"></span></label>
                                </div>
                            </div>
                        </form>
                        <p class="ls-score" id="lsScore" aria-live="polite"></p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
<script>
(function(){
  /* ---- Quiz: instant feedback on click ---- */
  var quiz = document.getElementById('lsQuiz');
  var scoreEl = document.getElementById('lsScore');
  var qs = quiz.querySelectorAll('.ls-q');

  function markQuestion(q){
    var answer = q.dataset.answer;
    var picked = q.querySelector('input:checked');
    q.querySelectorAll('.ls-opt').forEach(function(o){
      o.classList.remove('correct', 'wrong');
      var m = o.querySelector('.mark'); if(m) m.textContent = '';
    });
    var correctOpt = q.querySelector('input[value="' + answer + '"]').closest('.ls-opt');
    correctOpt.classList.add('correct');
    correctOpt.querySelector('.mark').textContent = '\u2713';
    if(picked && picked.value !== answer){
      var wrongOpt = picked.closest('.ls-opt');
      wrongOpt.classList.add('wrong');
      wrongOpt.querySelector('.mark').textContent = '\u2717';
    }
  }

  function updateScore(){
    var score = 0;
    qs.forEach(function(q){
      var picked = q.querySelector('input:checked');
      if(picked && picked.value === q.dataset.answer) score++;
    });
    var answered = quiz.querySelectorAll('input:checked').length;
    scoreEl.textContent = answered ? 'Score: ' + score + ' / ' + qs.length : '';
  }

  quiz.addEventListener('change', function(e){
    if(!e.target.matches('input[type="radio"]')) return;
    var q = e.target.closest('.ls-q');
    if(q) markQuestion(q);
    updateScore();
  });
})();
</script>
</body>
</html>
`,
/* Slide 9 */
  `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boston English Center</title>

    <link rel="preload" as="style" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <link rel="stylesheet" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <script src="https://bostonenglishcenter.com/template/core/dark-tailwind-storage.min.js"></script>
    <style>
        .bec-slide { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
        .bec-slide .kicker { display:inline-block; margin-bottom:.75rem; padding:.35rem .85rem; border-radius:9999px;
            font-size:.72rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:#fff;
            background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb); }
        .bec-slide h1 { margin:0 0 1.25rem; font-size:clamp(1.6rem,4vw,2.6rem); font-weight:900; line-height:1.1;
            letter-spacing:-.03em; background:linear-gradient(135deg,#4f46e5,#3b82f6); -webkit-background-clip:text;
            background-clip:text; color:transparent; }
        .bec-slide .lead { font-size:1.15rem; font-weight:700; color:#334155; }
        .bec-slide ul, .bec-slide ol { padding-inline-start:1.5rem; }
        .bec-slide li { margin:.4rem 0; line-height:1.6; }
        .bec-slide ul { list-style:disc; } .bec-slide ol { list-style:decimal; }
        .bec-slide li::marker { color:#4f46e5; font-weight:800; }
        .bec-slide table { width:100%; border-collapse:collapse; margin-top:.5rem; font-size:1rem; }
        .bec-slide th, .bec-slide td { border:1px solid #e2e8f0; padding:.55rem .75rem; text-align:left; vertical-align:top; }
        .bec-slide th { background:#eef2ff; font-weight:800; color:#3730a3; }
        .bec-slide .dialogue p { margin:.35rem 0; line-height:1.55; }
        .bec-slide .dialogue b { color:#4338ca; }
        .bec-slide .note { margin-top:1rem; font-style:italic; color:#64748b; }
        .dark .bec-slide .lead { color:#e2e8f0; }
        .dark .bec-slide th, .dark .bec-slide td { border-color:#475569; }
        .dark .bec-slide th { background:#312e5c; color:#c7d2fe; }
        .dark .bec-slide .dialogue b { color:#a5b4fc; }
        .dark .bec-slide .note { color:#94a3b8; }
    </style>

</head>
<body class="h-full overflow-x-hidden">
<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
    <div class="relative z-10">
        <div class="relative min-h-[100dvh] w-full overflow-x-hidden overflow-y-auto">
            <div class="bec-slide mx-auto flex min-h-[100dvh] w-full max-w-[900px] flex-col justify-center gap-4 px-6 py-10">
                <span class="kicker">New Vocabulary 2</span>
                <h1>Word / Phrase &ndash; Meaning</h1>
                <div class="bec-slide-body">
<style>
.nv-wrap{margin-top:.5rem}
.nv-lead{display:flex;align-items:center;gap:.6rem;margin:0 0 1.1rem;font-size:1.02rem;font-weight:700;color:#475569}
.dark .nv-lead{color:#cbd5e1}
.nv-lead .nv-dot{display:inline-flex;height:1.9rem;width:1.9rem;flex:0 0 auto;align-items:center;justify-content:center;border-radius:9999px;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);color:#fff;box-shadow:0 6px 16px -6px rgb(79 70 229 / 60%)}
.nv-lead .nv-dot svg{height:1.05rem;width:1.05rem}
.nv-table{width:100%;border-collapse:separate;border-spacing:0;border-radius:1.1rem;overflow:hidden;box-shadow:0 16px 40px -24px rgb(79 70 229 / 55%);border:1px solid #e2e8f0}
.dark .nv-table{border-color:#334155;box-shadow:0 16px 40px -24px rgb(0 0 0 / 60%)}
.nv-table thead th{background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);color:#fff;font-weight:800;font-size:.82rem;letter-spacing:.1em;text-transform:uppercase;text-align:left;padding:.85rem 1.1rem}
.nv-table thead th:first-child{width:42%}
.nv-table tbody tr{background:#fff;transition:background .15s}
.dark .nv-table tbody tr{background:#1e293b}
.nv-table tbody tr:nth-child(even){background:#f8faff}
.dark .nv-table tbody tr:nth-child(even){background:#172033}
.nv-table tbody tr:hover{background:#eef2ff}
.dark .nv-table tbody tr:hover{background:#312e5c}
.nv-table td{padding:.7rem 1.1rem;border-top:1px solid #e2e8f0;vertical-align:middle;font-size:.98rem}
.dark .nv-table td{border-top-color:#334155}
.nv-word{display:flex;align-items:center;gap:.6rem;font-weight:800;color:#1e293b}
.dark .nv-word{color:#e2e8f0}
.nv-speak{display:inline-flex;height:2rem;width:2rem;flex:0 0 auto;align-items:center;justify-content:center;border:none;border-radius:9999px;cursor:pointer;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);box-shadow:0 6px 14px -6px rgb(79 70 229 / 65%);transition:transform .12s,filter .12s}
.nv-speak:hover{transform:scale(1.08);filter:brightness(1.08)}
.nv-speak:active{transform:scale(.94)}
.nv-speak svg{height:1rem;width:1rem}
.nv-speak.playing{animation:nv-pulse 1s ease-in-out infinite}
@keyframes nv-pulse{0%,100%{box-shadow:0 0 0 0 rgb(79 70 229 / 55%)}50%{box-shadow:0 0 0 8px rgb(79 70 229 / 0%)}}
.nv-meaning{color:#334155}
.dark .nv-meaning{color:#cbd5e1}
.nv-foot{display:flex;flex-wrap:wrap;align-items:center;gap:.75rem;margin-top:1.25rem}
.nv-playall{display:inline-flex;align-items:center;gap:.55rem;padding:.7rem 1.35rem;border:none;border-radius:9999px;font-weight:800;font-size:.95rem;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);cursor:pointer;box-shadow:0 10px 24px -8px rgb(79 70 229 / 60%);transition:transform .12s,filter .12s}
.nv-playall:hover{transform:translateY(-2px);filter:brightness(1.06)}
.nv-playall:active{transform:scale(.97)}
.nv-playall svg{height:1.05rem;width:1.05rem}
.nv-hint{font-size:.85rem;font-weight:600;color:#64748b}
.dark .nv-hint{color:#94a3b8}
</style>
<div class="nv-wrap">
  <p class="nv-lead">
    <span class="nv-dot" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/></svg></span>
    Tap the speaker to hear each word. Listen and repeat.
  </p>
  <table class="nv-table">
    <thead><tr><th>Word / Phrase</th><th>Meaning</th></tr></thead>
    <tbody>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="medium steak" aria-label="Listen to medium steak"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>medium steak</span></td><td class="nv-meaning">cooked in the middle level (not rare, not well done)</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="rare" aria-label="Listen to rare"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>rare</span></td><td class="nv-meaning">meat that is cooked very lightly</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="apologize" aria-label="Listen to apologize"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>apologize</span></td><td class="nv-meaning">to say sorry</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="appreciate" aria-label="Listen to appreciate"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>appreciate</span></td><td class="nv-meaning">to be thankful for something</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="kitchen" aria-label="Listen to kitchen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>kitchen</span></td><td class="nv-meaning">the place where food is prepared</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="fresh fries" aria-label="Listen to fresh fries"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>fresh fries</span></td><td class="nv-meaning">newly cooked potato fries</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="certainly" aria-label="Listen to certainly"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>certainly</span></td><td class="nv-meaning">of course / definitely</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="sorted" aria-label="Listen to sorted"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>sorted</span></td><td class="nv-meaning">fixed or arranged correctly</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="right away" aria-label="Listen to right away"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>right away</span></td><td class="nv-meaning">immediately</td></tr>
      <tr><td><span class="nv-word"><button type="button" class="nv-speak" data-say="as quickly as possible" aria-label="Listen to as quickly as possible"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>as quickly as possible</span></td><td class="nv-meaning">very fast</td></tr>
    </tbody>
  </table>
  <div class="nv-foot">
    <button type="button" id="nvPlayAll" class="nv-playall">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
      Play all words
    </button>
    <span class="nv-hint">Tap the speaker to hear each word.</span>
  </div>
</div>
<script>
(function(){
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.nv-speak'));
  var playAll = document.getElementById('nvPlayAll');
  var current = null;
  function slug(text){ return String(text).toLowerCase().replace(/\\s+/g, '-'); }
  function srcFor(text){ return 'audio/' + slug(text) + '.mp3'; }
  function stop(){
    if(current){ current.pause(); current.currentTime = 0; current = null; }
    buttons.forEach(function(b){ b.classList.remove('playing'); });
  }
  function play(text, btn, onDone){
    stop();
    var a = new Audio(srcFor(text));
    current = a;
    if(btn) btn.classList.add('playing');
    a.addEventListener('ended', function(){
      if(btn) btn.classList.remove('playing');
      if(current === a) current = null;
      if(onDone) onDone();
    });
    a.addEventListener('error', function(){
      if(btn) btn.classList.remove('playing');
      if(current === a) current = null;
      if(onDone) onDone();
    });
    a.play();
  }
  buttons.forEach(function(b){
    b.addEventListener('click', function(){ play(b.dataset.say, b); });
  });
  if(playAll){
    playAll.addEventListener('click', function(){
      var i = 0;
      function next(){
        if(i >= buttons.length){ stop(); return; }
        var b = buttons[i++];
        play(b.dataset.say, b, function(){ setTimeout(next, 350); });
      }
      next();
    });
  }
})();
</script>
</div>
            </div>
        </div>
    </div>
</div>
</body>
</html>
`,
  /* Slide 10 */
  `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boston English Center</title>

    <link rel="preload" as="style" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <link rel="stylesheet" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <script src="https://bostonenglishcenter.com/template/core/dark-tailwind-storage.min.js"></script>
    <style>
        .bec-slide { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
        .bec-slide .kicker { display:inline-block; margin-bottom:.75rem; padding:.35rem .85rem; border-radius:9999px;
            font-size:.72rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:#fff;
            background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb); }
        .bec-slide h1 { margin:0 0 1.25rem; font-size:clamp(1.6rem,4vw,2.6rem); font-weight:900; line-height:1.1;
            letter-spacing:-.03em; background:linear-gradient(135deg,#4f46e5,#3b82f6); -webkit-background-clip:text;
            background-clip:text; color:transparent; }
        .bec-slide .lead { font-size:1.15rem; font-weight:700; color:#334155; }
        .bec-slide ul, .bec-slide ol { padding-inline-start:1.5rem; }
        .bec-slide li { margin:.4rem 0; line-height:1.6; }
        .bec-slide ul { list-style:disc; } .bec-slide ol { list-style:decimal; }
        .bec-slide li::marker { color:#4f46e5; font-weight:800; }
        .bec-slide table { width:100%; border-collapse:collapse; margin-top:.5rem; font-size:1rem; }
        .bec-slide th, .bec-slide td { border:1px solid #e2e8f0; padding:.55rem .75rem; text-align:left; vertical-align:top; }
        .bec-slide th { background:#eef2ff; font-weight:800; color:#3730a3; }
        .bec-slide .dialogue p { margin:.35rem 0; line-height:1.55; }
        .bec-slide .dialogue b { color:#4338ca; }
        .bec-slide .note { margin-top:1rem; font-style:italic; color:#64748b; }
        .dark .bec-slide .lead { color:#e2e8f0; }
        .dark .bec-slide th, .dark .bec-slide td { border-color:#475569; }
        .dark .bec-slide th { background:#312e5c; color:#c7d2fe; }
        .dark .bec-slide .dialogue b { color:#a5b4fc; }
        .dark .bec-slide .note { color:#94a3b8; }
    </style>
<style>
.ap-wrap{margin-top:.5rem}
.ap-lead{display:flex;align-items:center;gap:.6rem;margin:0 0 1.1rem;font-size:1.02rem;font-weight:700;color:#475569}
.dark .ap-lead{color:#cbd5e1}
.ap-lead .ap-dot{display:inline-flex;height:1.9rem;width:1.9rem;flex:0 0 auto;align-items:center;justify-content:center;border-radius:9999px;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);color:#fff;box-shadow:0 6px 16px -6px rgb(79 70 229 / 60%)}
.ap-lead .ap-dot svg{height:1.05rem;width:1.05rem}
.ap-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem}
@media (max-width:820px){.ap-grid{grid-template-columns:1fr}}
.ap-col{border-radius:1.1rem;overflow:hidden;border:1px solid #e2e8f0;background:#fff;box-shadow:0 16px 40px -26px rgb(15 23 42 / 45%);display:flex;flex-direction:column}
.dark .ap-col{background:#1e293b;border-color:#334155}
.ap-head{display:flex;align-items:center;gap:.6rem;padding:.85rem 1rem;color:#fff;font-weight:900;font-size:1rem}
.ap-head .ap-ico{display:inline-flex;height:1.7rem;width:1.7rem;flex:0 0 auto;align-items:center;justify-content:center;border-radius:9999px;background:rgba(255,255,255,.22)}
.ap-head .ap-ico svg{height:1rem;width:1rem}
.ap-col.ap-a .ap-head{background:linear-gradient(135deg,#b91c1c,#dc2626)}
.ap-col.ap-b .ap-head{background:linear-gradient(135deg,#15803d,#16a34a)}
.ap-col.ap-c .ap-head{background:linear-gradient(135deg,#6d28d9,#7c3aed)}
.ap-desc{padding:.7rem 1rem;font-size:.9rem;font-weight:600;color:#475569;border-bottom:1px solid #eef2f7}
.dark .ap-desc{color:#cbd5e1;border-bottom-color:#334155}
.ap-bubble{margin:1rem;padding:.85rem 1rem;border-radius:1rem;font-weight:800;font-size:1rem;position:relative;display:flex;align-items:center;gap:.6rem}
.ap-bubble:after{content:"";position:absolute;left:1.4rem;bottom:-8px;width:14px;height:14px;transform:rotate(45deg);background:inherit}
.ap-col.ap-a .ap-bubble{background:#fee2e2;color:#991b1b}
.ap-col.ap-b .ap-bubble{background:#dcfce7;color:#166534}
.ap-col.ap-c .ap-bubble{background:#ede9fe;color:#5b21b6}
.dark .ap-col.ap-a .ap-bubble{background:#4c1d1d;color:#fecaca}
.dark .ap-col.ap-b .ap-bubble{background:#14351f;color:#bbf7d0}
.dark .ap-col.ap-c .ap-bubble{background:#2e1065;color:#ddd6fe}
.ap-bubble .ap-say{display:inline-flex;height:1.9rem;width:1.9rem;flex:0 0 auto;align-items:center;justify-content:center;border:none;border-radius:9999px;cursor:pointer;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);box-shadow:0 6px 14px -6px rgb(79 70 229 / 65%);transition:transform .12s,filter .12s}
.ap-bubble .ap-say:hover{transform:scale(1.08);filter:brightness(1.08)}
.ap-bubble .ap-say:active{transform:scale(.94)}
.ap-bubble .ap-say svg{height:.95rem;width:.95rem}
.ap-bubble .ap-say.playing{animation:ap-pulse 1s ease-in-out infinite}
@keyframes ap-pulse{0%,100%{box-shadow:0 0 0 0 rgb(79 70 229 / 55%)}50%{box-shadow:0 0 0 8px rgb(79 70 229 / 0%)}}
.ap-expr{padding:0 1rem 1rem;margin-top:auto}
.ap-expr h3{margin:.2rem 0 .5rem;font-size:.72rem;font-weight:900;letter-spacing:.12em;text-transform:uppercase;color:#64748b}
.dark .ap-expr h3{color:#94a3b8}
.ap-expr ul{list-style:none;padding:0;margin:0}
.ap-expr li{display:flex;align-items:center;gap:.5rem;padding:.35rem 0;font-size:.92rem;color:#334155;border-bottom:1px dashed #eef2f7}
.dark .ap-expr li{color:#cbd5e1;border-bottom-color:#334155}
.ap-expr li:last-child{border-bottom:none}
.ap-expr .ap-say{display:inline-flex;height:1.6rem;width:1.6rem;flex:0 0 auto;align-items:center;justify-content:center;border:none;border-radius:9999px;cursor:pointer;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);box-shadow:0 5px 12px -6px rgb(79 70 229 / 65%);transition:transform .12s,filter .12s}
.ap-expr .ap-say:hover{transform:scale(1.1);filter:brightness(1.08)}
.ap-expr .ap-say:active{transform:scale(.92)}
.ap-expr .ap-say svg{height:.8rem;width:.8rem}
.ap-expr .ap-say.playing{animation:ap-pulse 1s ease-in-out infinite}
</style>
</head>
<body class="h-full overflow-x-hidden">
<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
    <div class="relative z-10">
        <div class="relative min-h-[100dvh] w-full overflow-x-hidden overflow-y-auto">
            <div class="bec-slide mx-auto flex min-h-[100dvh] w-full max-w-[900px] flex-col justify-center gap-4 px-6 py-10">
                <span class="kicker">New Language</span>
                <h1>Apologies in a Restaurant</h1>
                <div class="bec-slide-body">
<div class="ap-wrap">
  <p class="ap-lead">
    <span class="ap-dot" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/></svg></span>
    Complaints &amp; resolutions &mdash; tap the speaker to listen and repeat.
  </p>
  <div class="ap-grid">
    <div class="ap-col ap-a">
      <div class="ap-head"><span class="ap-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>1. Apologizing</div>
      <div class="ap-desc">The staff apologizes for the problem.</div>
      <div class="ap-bubble"><button type="button" class="ap-say" data-say="I'm very sorry about that." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>&ldquo;I&rsquo;m very sorry about that.&rdquo;</div>
      <div class="ap-expr">
        <h3>Useful expressions</h3>
        <ul>
          <li><button type="button" class="ap-say" data-say="I'm very sorry for the inconvenience." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>I&rsquo;m very sorry for the inconvenience.</li>
          <li><button type="button" class="ap-say" data-say="I apologize for the mistake." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>I apologize for the mistake.</li>
          <li><button type="button" class="ap-say" data-say="That's our fault." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>That&rsquo;s our fault.</li>
          <li><button type="button" class="ap-say" data-say="I'm sorry we didn't meet your expectations." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>I&rsquo;m sorry we didn&rsquo;t meet your expectations.</li>
          <li><button type="button" class="ap-say" data-say="Please accept our apologies." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>Please accept our apologies.</li>
        </ul>
      </div>
    </div>
    <div class="ap-col ap-b">
      <div class="ap-head"><span class="ap-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>2. Accepting an Apology</div>
      <div class="ap-desc">The customer accepts the apology.</div>
      <div class="ap-bubble"><button type="button" class="ap-say" data-say="That's okay, thank you." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>&ldquo;That&rsquo;s okay, thank you.&rdquo;</div>
      <div class="ap-expr">
        <h3>Useful expressions</h3>
        <ul>
          <li><button type="button" class="ap-say" data-say="That's okay." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>That&rsquo;s okay.</li>
          <li><button type="button" class="ap-say" data-say="Thank you." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>Thank you.</li>
          <li><button type="button" class="ap-say" data-say="I appreciate your apology." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>I appreciate your apology.</li>
          <li><button type="button" class="ap-say" data-say="It's alright." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>It&rsquo;s alright.</li>
          <li><button type="button" class="ap-say" data-say="No worries." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>No worries.</li>
        </ul>
      </div>
    </div>
    <div class="ap-col ap-c">
      <div class="ap-head"><span class="ap-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></span>3. Refusing an Apology</div>
      <div class="ap-desc">The customer is not satisfied and does not accept yet.</div>
      <div class="ap-bubble"><button type="button" class="ap-say" data-say="I'm still not satisfied with this." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>&ldquo;I&rsquo;m still not satisfied with this.&rdquo;</div>
      <div class="ap-expr">
        <h3>Useful expressions</h3>
        <ul>
          <li><button type="button" class="ap-say" data-say="I'm still not happy with this." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>I&rsquo;m still not happy with this.</li>
          <li><button type="button" class="ap-say" data-say="That's not acceptable." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>That&rsquo;s not acceptable.</li>
          <li><button type="button" class="ap-say" data-say="I don't think that's enough." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>I don&rsquo;t think that&rsquo;s enough.</li>
          <li><button type="button" class="ap-say" data-say="I would like a better solution." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>I would like a better solution.</li>
          <li><button type="button" class="ap-say" data-say="I'm disappointed." aria-label="Listen"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>I&rsquo;m disappointed.</li>
        </ul>
      </div>
    </div>
  </div>
</div>
<script>
(function(){
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.ap-say'));
  var current = null;
  function slug(text){ return String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function srcFor(text){ return 'audio/apology/' + slug(text) + '.mp3'; }
  function stop(){
    if(current){ current.pause(); current.currentTime = 0; current = null; }
    buttons.forEach(function(b){ b.classList.remove('playing'); });
  }
  function play(text, btn){
    stop();
    var a = new Audio(srcFor(text));
    current = a;
    if(btn) btn.classList.add('playing');
    a.addEventListener('ended', function(){
      if(btn) btn.classList.remove('playing');
      if(current === a) current = null;
    });
    a.addEventListener('error', function(){
      if(btn) btn.classList.remove('playing');
      if(current === a) current = null;
    });
    a.play();
  }
  buttons.forEach(function(b){
    b.addEventListener('click', function(){ play(b.dataset.say, b); });
  });
})();
</script>
</div>
            </div>
        </div>
    </div>
</div>
</body>
</html>
`,
  /* Slide 11 */
  `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boston English Center</title>

    <link rel="preload" as="style" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <link rel="stylesheet" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <script src="https://bostonenglishcenter.com/template/core/dark-tailwind-storage.min.js"></script>
    <style>
        .bec-slide { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
        .bec-slide .kicker { display:inline-block; margin-bottom:.75rem; padding:.35rem .85rem; border-radius:9999px;
            font-size:.72rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:#fff;
            background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb); }
        .bec-slide h1 { margin:0 0 1.25rem; font-size:clamp(1.6rem,4vw,2.6rem); font-weight:900; line-height:1.1;
            letter-spacing:-.03em; background:linear-gradient(135deg,#4f46e5,#3b82f6); -webkit-background-clip:text;
            background-clip:text; color:transparent; }
        .bec-slide .lead { font-size:1.15rem; font-weight:700; color:#334155; }
        .bec-slide ul, .bec-slide ol { padding-inline-start:1.5rem; }
        .bec-slide li { margin:.4rem 0; line-height:1.6; }
        .bec-slide ul { list-style:disc; } .bec-slide ol { list-style:decimal; }
        .bec-slide li::marker { color:#4f46e5; font-weight:800; }
        .bec-slide table { width:100%; border-collapse:collapse; margin-top:.5rem; font-size:1rem; }
        .bec-slide th, .bec-slide td { border:1px solid #e2e8f0; padding:.55rem .75rem; text-align:left; vertical-align:top; }
        .bec-slide th { background:#eef2ff; font-weight:800; color:#3730a3; }
        .bec-slide .dialogue p { margin:.35rem 0; line-height:1.55; }
        .bec-slide .dialogue b { color:#4338ca; }
        .bec-slide .note { margin-top:1rem; font-style:italic; color:#64748b; }
        .dark .bec-slide .lead { color:#e2e8f0; }
        .dark .bec-slide th, .dark .bec-slide td { border-color:#475569; }
        .dark .bec-slide th { background:#312e5c; color:#c7d2fe; }
        .dark .bec-slide .dialogue b { color:#a5b4fc; }
        .dark .bec-slide .note { color:#94a3b8; }
    </style>
<style>
.sc-wrap{margin-top:.5rem}
.sc-lead{display:flex;align-items:center;gap:.6rem;margin:0 0 1.1rem;font-size:1.02rem;font-weight:700;color:#475569}
.dark .sc-lead{color:#cbd5e1}
.sc-lead .sc-dot{display:inline-flex;height:1.9rem;width:1.9rem;flex:0 0 auto;align-items:center;justify-content:center;border-radius:9999px;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);color:#fff;box-shadow:0 6px 16px -6px rgb(79 70 229 / 60%)}
.sc-lead .sc-dot svg{height:1.05rem;width:1.05rem}
.sc-list{display:flex;flex-direction:column;gap:1rem}
.sc-item{border:1px solid #e2e8f0;border-radius:1.1rem;background:linear-gradient(180deg,#ffffff,#f8fafc);padding:1rem 1.1rem 1.15rem;box-shadow:0 14px 34px -24px rgb(15 23 42 / 45%)}
.dark .sc-item{border-color:#334155;background:linear-gradient(180deg,#1e293b,#0f172a)}
.sc-num{display:inline-flex;align-items:center;justify-content:center;height:1.6rem;min-width:1.6rem;padding:0 .5rem;border-radius:9999px;font-size:.72rem;font-weight:900;letter-spacing:.06em;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);box-shadow:0 5px 12px -6px rgb(79 70 229 / 60%)}
.sc-prompt{display:flex;align-items:center;gap:.55rem;margin:0 0 .7rem;font-size:.78rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#64748b}
.dark .sc-prompt{color:#94a3b8}
.sc-bank{display:flex;flex-wrap:wrap;gap:.5rem;min-height:2.6rem;padding:.55rem;border-radius:.85rem;background:#f1f5f9;border:1px dashed #cbd5e1}
.dark .sc-bank{background:#0f172a;border-color:#334155}
.sc-chip{padding:.45rem .8rem;border-radius:9999px;border:1px solid #c7d2fe;background:#fff;color:#3730a3;font-weight:700;font-size:.95rem;cursor:pointer;transition:transform .12s,box-shadow .12s,background .12s;box-shadow:0 4px 10px -6px rgb(79 70 229 / 45%)}
.dark .sc-chip{background:#1e293b;border-color:#4338ca;color:#c7d2fe}
.sc-chip:hover{transform:translateY(-2px);background:#eef2ff}
.dark .sc-chip:hover{background:#312e5c}
.sc-chip:active{transform:scale(.95)}
.sc-chip.used{visibility:hidden}
.sc-answer{display:flex;flex-wrap:wrap;gap:.5rem;min-height:2.9rem;margin-top:.6rem;padding:.55rem;border-radius:.85rem;background:#fff;border:2px dashed #c7d2fe}
.dark .sc-answer{background:#1e293b;border-color:#4338ca}
.sc-answer.correct{border-color:#16a34a;border-style:solid;background:#f0fdf4}
.dark .sc-answer.correct{background:#14321f}
.sc-answer.wrong{border-color:#dc2626;border-style:solid;background:#fef2f2}
.dark .sc-answer.wrong{background:#3a1a1a}
.sc-answer .sc-chip{cursor:pointer}
.sc-actions{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem;margin-top:.7rem}
.sc-btn{padding:.55rem 1.1rem;border-radius:9999px;font-weight:800;font-size:.88rem;cursor:pointer;border:1px solid transparent;transition:background .15s,transform .1s,filter .15s}
.sc-btn:active{transform:scale(.97)}
.sc-btn-check{color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);box-shadow:0 8px 20px -8px rgb(79 70 229 / 60%)}
.sc-btn-check:hover{filter:brightness(1.07)}
.sc-btn-reset{color:#4f46e5;background:#fff;border-color:#c7d2fe}
.dark .sc-btn-reset{color:#c7d2fe;background:#1e293b;border-color:#4338ca}
.sc-btn-reset:hover{background:#eef2ff}
.dark .sc-btn-reset:hover{background:#312e5c}
.sc-feedback{font-weight:800;font-size:.9rem}
.sc-feedback.ok{color:#16a34a}
.sc-feedback.no{color:#dc2626}
.sc-solution{margin-top:.6rem;font-size:.92rem;color:#475569}
.dark .sc-solution{color:#cbd5e1}
.sc-solution b{color:#4338ca}
.dark .sc-solution b{color:#a5b4fc}
.sc-solution[hidden]{display:none}
.sc-score{margin-top:1.25rem;font-weight:800;color:#4f46e5;text-align:center}
.dark .sc-score{color:#a5b4fc}
</style>
</head>
<body class="h-full overflow-x-hidden">
<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
    <div class="relative z-10">
        <div class="relative min-h-[100dvh] w-full overflow-x-hidden overflow-y-auto">
            <div class="bec-slide mx-auto flex min-h-[100dvh] w-full max-w-[900px] flex-col justify-center gap-4 px-6 py-10">
                <span class="kicker">Practice 3</span>
                <h1>Put the words in the correct order</h1>
                <div class="bec-slide-body">
<div class="sc-wrap">
  <p class="sc-lead">
    <span class="sc-dot" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h10M4 17h7"/></svg></span>
    Tap the words in the right order to build each sentence, then press <b>Check</b>.
  </p>
  <div class="sc-list" id="scList"></div>
  <p class="sc-score" id="scScore" aria-live="polite"></p>
</div>
<script>
(function(){
  var DATA = [
    { scrambled: "my steak medium I prefer.", answer: "I prefer my steak medium." },
    { scrambled: "too This salad dressing has much.", answer: "This salad dressing has too much." },
    { scrambled: "hair There's my soup in!", answer: "There's hair in my soup!" },
    { scrambled: "my complain want because order is I wrong to.", answer: "I want to complain because my order is wrong." },
    { scrambled: "charge the much meal you will for How?", answer: "How much will you charge for the meal?" },
    { scrambled: "back bring and dish a Send better it me.", answer: "Send it back and bring me a better dish." }
  ];

  var list = document.getElementById('scList');
  var scoreEl = document.getElementById('scScore');
  if(!list) return;

  function tokens(s){ return s.split(/\\s+/).filter(Boolean); }

  // Build the word bank from the CORRECT sentence's words, then shuffle them,
  // so every chip always matches the target sentence exactly (punctuation included).
  function shuffle(arr){
    var a = arr.slice();
    for(var i = a.length - 1; i > 0; i--){
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  DATA.forEach(function(item, idx){
    var itemEl = document.createElement('div');
    itemEl.className = 'sc-item';

    var prompt = document.createElement('p');
    prompt.className = 'sc-prompt';
    prompt.innerHTML = '<span class="sc-num">' + (idx + 1) + '</span> Scrambled words';
    itemEl.appendChild(prompt);

    var bank = document.createElement('div');
    bank.className = 'sc-bank';
    var answer = document.createElement('div');
    answer.className = 'sc-answer';

    var words = shuffle(tokens(item.answer));
    words.forEach(function(w){
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'sc-chip';
      chip.textContent = w;
      chip.addEventListener('click', function(){
        if(chip.classList.contains('used')) return;
        chip.classList.add('used');
        var clone = chip.cloneNode(true);
        clone.classList.remove('used');
        clone.addEventListener('click', function(){
          clone.remove();
          chip.classList.remove('used');
          answer.classList.remove('correct','wrong');
          feedback.textContent = '';
          solution.hidden = true;
        });
        answer.appendChild(clone);
        answer.classList.remove('correct','wrong');
        feedback.textContent = '';
        solution.hidden = true;
      });
      bank.appendChild(chip);
    });

    var actions = document.createElement('div');
    actions.className = 'sc-actions';
    var checkBtn = document.createElement('button');
    checkBtn.type = 'button';
    checkBtn.className = 'sc-btn sc-btn-check';
    checkBtn.textContent = 'Check';
    var resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'sc-btn sc-btn-reset';
    resetBtn.textContent = 'Reset';
    var feedback = document.createElement('span');
    feedback.className = 'sc-feedback';
    actions.appendChild(checkBtn);
    actions.appendChild(resetBtn);
    actions.appendChild(feedback);

    var solution = document.createElement('p');
    solution.className = 'sc-solution';
    solution.hidden = true;
    solution.innerHTML = 'Correct sentence: <b>' + item.answer + '</b>';

    checkBtn.addEventListener('click', function(){
      var built = Array.prototype.slice.call(answer.querySelectorAll('.sc-chip')).map(function(c){ return c.textContent; }).join(' ');
      var target = tokens(item.answer).join(' ');
      answer.classList.remove('correct','wrong');
      if(built === target){
        answer.classList.add('correct');
        feedback.textContent = 'Correct!';
        feedback.className = 'sc-feedback ok';
        solution.hidden = true;
      } else {
        answer.classList.add('wrong');
        feedback.textContent = 'Not quite.';
        feedback.className = 'sc-feedback no';
        solution.hidden = false;
      }
      updateScore();
    });

    resetBtn.addEventListener('click', function(){
      Array.prototype.slice.call(answer.querySelectorAll('.sc-chip')).forEach(function(c){ c.remove(); });
      Array.prototype.slice.call(bank.querySelectorAll('.sc-chip')).forEach(function(c){ c.classList.remove('used'); });
      answer.classList.remove('correct','wrong');
      feedback.textContent = '';
      solution.hidden = true;
      updateScore();
    });

    itemEl.appendChild(bank);
    itemEl.appendChild(answer);
    itemEl.appendChild(actions);
    itemEl.appendChild(solution);
    list.appendChild(itemEl);
  });

  function updateScore(){
    var total = DATA.length;
    var correct = document.querySelectorAll('.sc-answer.correct').length;
    scoreEl.textContent = correct + ' / ' + total + ' correct';
  }
})();
</script>
</div>
            </div>
        </div>
    </div>
</div>
</body>
</html>
`,
  /* Slide 12 */
  `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boston English Center</title>

    <link rel="preload" as="style" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <link rel="stylesheet" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <script src="https://bostonenglishcenter.com/template/core/dark-tailwind-storage.min.js"></script>
    <style>
        .bec-slide { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
        .bec-slide .kicker { display:inline-block; margin-bottom:.75rem; padding:.35rem .85rem; border-radius:9999px;
            font-size:.72rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:#fff;
            background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb); }
        .bec-slide h1 { margin:0 0 1.25rem; font-size:clamp(1.6rem,4vw,2.6rem); font-weight:900; line-height:1.1;
            letter-spacing:-.03em; background:linear-gradient(135deg,#4f46e5,#3b82f6); -webkit-background-clip:text;
            background-clip:text; color:transparent; }
        .bec-slide .lead { font-size:1.15rem; font-weight:700; color:#334155; }
        .bec-slide ul, .bec-slide ol { padding-inline-start:1.5rem; }
        .bec-slide li { margin:.4rem 0; line-height:1.6; }
        .bec-slide ul { list-style:disc; } .bec-slide ol { list-style:decimal; }
        .bec-slide li::marker { color:#4f46e5; font-weight:800; }
        .bec-slide table { width:100%; border-collapse:collapse; margin-top:.5rem; font-size:1rem; }
        .bec-slide th, .bec-slide td { border:1px solid #e2e8f0; padding:.55rem .75rem; text-align:left; vertical-align:top; }
        .bec-slide th { background:#eef2ff; font-weight:800; color:#3730a3; }
        .bec-slide .dialogue p { margin:.35rem 0; line-height:1.55; }
        .bec-slide .dialogue b { color:#4338ca; }
        .bec-slide .note { margin-top:1rem; font-style:italic; color:#64748b; }
        .dark .bec-slide .lead { color:#e2e8f0; }
        .dark .bec-slide th, .dark .bec-slide td { border-color:#475569; }
        .dark .bec-slide th { background:#312e5c; color:#c7d2fe; }
        .dark .bec-slide .dialogue b { color:#a5b4fc; }
        .dark .bec-slide .note { color:#94a3b8; }
    </style>
<style>
.wr-wrap{margin-top:.5rem}
.wr-lead{display:flex;align-items:center;gap:.6rem;margin:0 0 1.1rem;font-size:1.02rem;font-weight:700;color:#475569}
.dark .wr-lead{color:#cbd5e1}
.wr-lead .wr-dot{display:inline-flex;height:1.9rem;width:1.9rem;flex:0 0 auto;align-items:center;justify-content:center;border-radius:9999px;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);color:#fff;box-shadow:0 6px 16px -6px rgb(79 70 229 / 60%)}
.wr-lead .wr-dot svg{height:1.05rem;width:1.05rem}
.wr-task{border:1px solid #e2e8f0;border-radius:1.1rem;background:linear-gradient(180deg,#ffffff,#f8fafc);padding:1.1rem 1.2rem;box-shadow:0 14px 34px -24px rgb(15 23 42 / 45%);margin-bottom:1rem}
.dark .wr-task{border-color:#334155;background:linear-gradient(180deg,#1e293b,#0f172a)}
.wr-task p{margin:0 0 .7rem;font-size:1rem;line-height:1.55;color:#1e293b}
.dark .wr-task p{color:#e2e8f0}
.wr-task ul{margin:.2rem 0 0;padding-inline-start:1.4rem}
.wr-task li{margin:.3rem 0;line-height:1.5;color:#334155}
.dark .wr-task li{color:#cbd5e1}
.wr-task li::marker{color:#4f46e5;font-weight:800}
.wr-badge{display:inline-block;margin-left:.4rem;padding:.15rem .6rem;border-radius:9999px;font-size:.72rem;font-weight:800;letter-spacing:.06em;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb)}
.wr-expr{margin-top:1rem}
.wr-expr h3{margin:0 0 .5rem;font-size:.72rem;font-weight:900;letter-spacing:.12em;text-transform:uppercase;color:#64748b}
.dark .wr-expr h3{color:#94a3b8}
.wr-chips{display:flex;flex-wrap:wrap;gap:.5rem}
.wr-chip{padding:.4rem .8rem;border-radius:9999px;border:1px solid #c7d2fe;background:#eef2ff;color:#3730a3;font-weight:700;font-size:.9rem}
.dark .wr-chip{background:#312e5c;border-color:#4338ca;color:#c7d2fe}
.wr-editor{border:1px solid #e2e8f0;border-radius:1.1rem;background:#fff;padding:1rem 1.1rem;box-shadow:0 14px 34px -24px rgb(15 23 42 / 45%)}
.dark .wr-editor{border-color:#334155;background:#1e293b}
.wr-editor label{display:block;font-weight:800;color:#1e293b;margin-bottom:.5rem;font-size:.95rem}
.dark .wr-editor label{color:#e2e8f0}
.wr-area{width:100%;min-height:9rem;resize:vertical;border:1px solid #cbd5e1;border-radius:.85rem;padding:.8rem .9rem;font-size:1rem;line-height:1.55;font-family:inherit;color:#0f172a;background:#f8fafc;box-sizing:border-box}
.dark .wr-area{background:#0f172a;border-color:#334155;color:#e2e8f0}
.wr-area:focus{outline:none;border-color:#4f46e5;box-shadow:0 0 0 3px rgb(79 70 229 / 20%)}
.wr-meta{display:flex;flex-wrap:wrap;align-items:center;gap:.75rem;margin-top:.7rem}
.wr-count{font-weight:800;font-size:.9rem;color:#4f46e5}
.dark .wr-count{color:#a5b4fc}
.wr-count.ok{color:#16a34a}
.wr-count.over{color:#dc2626}
.wr-btn{padding:.55rem 1.1rem;border-radius:9999px;font-weight:800;font-size:.88rem;cursor:pointer;border:1px solid transparent;transition:background .15s,transform .1s,filter .15s}
.wr-btn:active{transform:scale(.97)}
.wr-btn-primary{color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);box-shadow:0 8px 20px -8px rgb(79 70 229 / 60%)}
.wr-btn-primary:hover{filter:brightness(1.07)}
.wr-btn-ghost{color:#4f46e5;background:#fff;border-color:#c7d2fe}
.dark .wr-btn-ghost{color:#c7d2fe;background:#1e293b;border-color:#4338ca}
.wr-btn-ghost:hover{background:#eef2ff}
.dark .wr-btn-ghost:hover{background:#312e5c}
.wr-hint{margin-top:.6rem;font-size:.85rem;font-style:italic;color:#64748b}
.dark .wr-hint{color:#94a3b8}
</style>
</head>
<body class="h-full overflow-x-hidden">
<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
    <div class="relative z-10">
        <div class="relative min-h-[100dvh] w-full overflow-x-hidden overflow-y-auto">
            <div class="bec-slide mx-auto flex min-h-[100dvh] w-full max-w-[900px] flex-col justify-center gap-4 px-6 py-10">
                <span class="kicker">Writing</span>
                <h1>Write a complaint email</h1>
                <div class="bec-slide-body">
<div class="wr-wrap">
  <p class="wr-lead">
    <span class="wr-dot" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></span>
    Write your email in the box below. Aim for 40&ndash;60 words.
  </p>

  <div class="wr-task">
    <p>You had a problem at a restaurant last weekend. Write a short complaint email to the restaurant manager. Include:</p>
    <ul>
      <li>where you went</li>
      <li>what the problem was</li>
      <li>what the waiter did</li>
      <li>what you want the restaurant to do</li>
    </ul>
    <p style="margin-top:.7rem">Use <b>40&ndash;60 words</b>.<span class="wr-badge">40&ndash;60 words</span></p>
    <div class="wr-expr">
      <h3>You can use these expressions</h3>
      <div class="wr-chips">
        <span class="wr-chip">I visited your restaurant on&hellip;</span>
        <span class="wr-chip">There was a problem with&hellip;</span>
        <span class="wr-chip">The food was&hellip;</span>
        <span class="wr-chip">The waiter&hellip;</span>
        <span class="wr-chip">I would like&hellip;</span>
      </div>
    </div>
  </div>

  <div class="wr-editor">
    <label for="wrArea">Your complaint email</label>
    <textarea id="wrArea" class="wr-area" placeholder="Dear Manager,&#10;&#10;I visited your restaurant on&hellip;"></textarea>
    <div class="wr-meta">
      <span id="wrCount" class="wr-count">0 words</span>
      <button type="button" id="wrClear" class="wr-btn wr-btn-ghost">Clear</button>
    </div>
    <p class="wr-hint">Tip: start with &ldquo;Dear Manager,&rdquo; and finish with &ldquo;Yours sincerely,&rdquo; plus your name.</p>
  </div>
</div>
<script>
(function(){
  var area = document.getElementById('wrArea');
  var count = document.getElementById('wrCount');
  var clear = document.getElementById('wrClear');
  if(!area || !count) return;

  function words(t){
    var m = String(t).trim().match(/[A-Za-z0-9'&\\-]+/g);
    return m ? m.length : 0;
  }
  function update(){
    var n = words(area.value);
    count.textContent = n + (n === 1 ? ' word' : ' words');
    count.className = 'wr-count';
    if(n >= 40 && n <= 60) count.classList.add('ok');
    else if(n > 60) count.classList.add('over');
  }
  area.addEventListener('input', update);
  clear.addEventListener('click', function(){ area.value = ''; update(); area.focus(); });
  update();
})();
</script>
</div>
            </div>
        </div>
    </div>
</div>
</body>
</html>
`,
  /* Slide 13 */
  `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boston English Center</title>

    <link rel="preload" as="style" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <link rel="stylesheet" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <script src="https://bostonenglishcenter.com/template/core/dark-tailwind-storage.min.js"></script>
    <style>
        .bec-slide { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
        .bec-slide .kicker { display:inline-block; margin-bottom:.75rem; padding:.35rem .85rem; border-radius:9999px;
            font-size:.72rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:#fff;
            background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb); }
        .bec-slide h1 { margin:0 0 1.25rem; font-size:clamp(1.6rem,4vw,2.6rem); font-weight:900; line-height:1.1;
            letter-spacing:-.03em; background:linear-gradient(135deg,#4f46e5,#3b82f6); -webkit-background-clip:text;
            background-clip:text; color:transparent; }
        .bec-slide .lead { font-size:1.15rem; font-weight:700; color:#334155; }
        .bec-slide ul, .bec-slide ol { padding-inline-start:1.5rem; }
        .bec-slide li { margin:.4rem 0; line-height:1.6; }
        .bec-slide ul { list-style:disc; } .bec-slide ol { list-style:decimal; }
        .bec-slide li::marker { color:#4f46e5; font-weight:800; }
        .bec-slide table { width:100%; border-collapse:collapse; margin-top:.5rem; font-size:1rem; }
        .bec-slide th, .bec-slide td { border:1px solid #e2e8f0; padding:.55rem .75rem; text-align:left; vertical-align:top; }
        .bec-slide th { background:#eef2ff; font-weight:800; color:#3730a3; }
        .bec-slide .dialogue p { margin:.35rem 0; line-height:1.55; }
        .bec-slide .dialogue b { color:#4338ca; }
        .bec-slide .note { margin-top:1rem; font-style:italic; color:#64748b; }
        .dark .bec-slide .lead { color:#e2e8f0; }
        .dark .bec-slide th, .dark .bec-slide td { border-color:#475569; }
        .dark .bec-slide th { background:#312e5c; color:#c7d2fe; }
        .dark .bec-slide .dialogue b { color:#a5b4fc; }
        .dark .bec-slide .note { color:#94a3b8; }
    </style>
<style>
.lw-wrap{margin-top:.5rem}
.lw-grid{display:grid;grid-template-columns:1fr;gap:1.25rem;align-items:stretch}
@media (min-width:640px){.lw-grid{grid-template-columns:1fr 1fr;gap:1.5rem}}
.lw-guide{position:relative;overflow:hidden;border:1px solid #e2e8f0;border-radius:1.5rem;background:linear-gradient(180deg,#ffffff,#f8fafc);padding:1.6rem 1.6rem 1.5rem;box-shadow:0 18px 40px -28px rgb(15 23 42 / 45%);display:flex;flex-direction:column}
.lw-guide::before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:linear-gradient(180deg,#7c3aed,#4f46e5,#2563eb)}
.dark .lw-guide{border-color:#334155;background:linear-gradient(180deg,#1e293b,#0f172a)}
.lw-guide .lw-guide-title{display:inline-flex;align-items:center;gap:.5rem;margin:0 0 1.1rem;font-size:.72rem;font-weight:900;letter-spacing:.14em;text-transform:uppercase;color:#6366f1}
.lw-guide .lw-guide-title::before{content:"";width:.55rem;height:.55rem;border-radius:9999px;background:linear-gradient(135deg,#7c3aed,#2563eb);box-shadow:0 0 0 4px rgb(99 102 241 / 15%)}
.dark .lw-guide .lw-guide-title{color:#a5b4fc}
.lw-guide .lw-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:.85rem}
.lw-guide .lw-step{display:flex;gap:.85rem;align-items:flex-start}
.lw-guide .lw-step .n{flex:0 0 auto;width:1.7rem;height:1.7rem;border-radius:9999px;display:flex;align-items:center;justify-content:center;font-size:.82rem;font-weight:900;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5);box-shadow:0 6px 14px -6px rgb(79 70 229 / 70%)}
.lw-guide .lw-step .txt{font-size:1rem;font-weight:600;line-height:1.5;color:#334155;padding-top:.1rem}
.dark .lw-guide .lw-step .txt{color:#cbd5e1}
.lw-guide .lw-examples{margin-top:1.2rem;border-top:1px dashed #c7d2fe;padding-top:1rem;display:flex;flex-direction:column;gap:.6rem}
.dark .lw-guide .lw-examples{border-color:#4338ca}
.lw-guide .lw-ex{background:#eef2ff;border:1px solid #e0e7ff;border-radius:.9rem;padding:.6rem .8rem;font-size:.92rem;line-height:1.5;color:#334155}
.dark .lw-guide .lw-ex{background:#1e1b4b;border-color:#3730a3;color:#cbd5e1}
.lw-guide .lw-ex b{display:block;font-size:.68rem;font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:#6366f1;margin-bottom:.15rem}
.dark .lw-guide .lw-ex b{color:#a5b4fc}
.lw-guide .lw-ex i{font-style:italic;color:#4338ca}
.dark .lw-guide .lw-ex i{color:#c7d2fe}
.lw-card{position:relative;overflow:hidden;background:#fff;border:1px solid #e2e8f0;border-radius:1.5rem;padding:1.4rem 1.5rem;box-shadow:0 18px 40px -28px rgb(15 23 42 / 55%);display:flex;flex-direction:column}
.lw-card::before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:linear-gradient(180deg,#7c3aed,#4f46e5,#2563eb)}
.dark .lw-card{background:#1e293b;border-color:#334155}
.lw-head{display:flex;align-items:center;gap:.9rem;margin-bottom:1rem}
.lw-head img{width:3rem;height:3rem;border-radius:9999px;border:2px solid #fff;object-fit:cover;box-shadow:0 2px 6px rgb(15 23 42 / 15%)}
.lw-head h3{margin:0;font-weight:800;color:#0f172a;line-height:1}
.dark .lw-head h3{color:#f1f5f9}
.lw-head span{font-size:.7rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#94a3b8}
.lw-area{width:100%;flex:1;min-height:9rem;resize:vertical;border:1px solid #e2e8f0;border-radius:1.25rem;padding:.9rem 1rem;font-size:1rem;line-height:1.55;font-family:inherit;color:#1e293b;background:#f8fafc;box-sizing:border-box}
.dark .lw-area{background:#0f172a;border-color:#334155;color:#e2e8f0}
.lw-area:focus{outline:none;border-color:#6366f1;box-shadow:0 0 0 4px rgb(99 102 241 / 12%);background:#fff}
.dark .lw-area:focus{background:#0f172a}
.lw-btn{width:100%;margin-top:1rem;padding:.8rem;border-radius:9999px;font-weight:800;font-size:.95rem;color:#fff;border:none;cursor:pointer;background:#cbd5e1;transition:all .15s}
.lw-btn.ready{background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb);box-shadow:0 10px 24px -10px rgb(79 70 229 / 65%)}
.lw-btn.ready:hover{filter:brightness(1.07)}
.lw-btn:not(.ready){cursor:not-allowed}
.lw-toast{position:fixed;bottom:2rem;right:2rem;z-index:2000;display:flex;flex-direction:column;gap:.75rem}
.lw-toast .t{background:#0f172a;color:#fff;padding:.75rem 1.5rem;border-radius:9999px;font-size:.85rem;font-weight:800;box-shadow:0 20px 40px -20px rgb(0 0 0 / 60%);border-left:4px solid #34d399;opacity:0;transform:translateX(120%);transition:all .3s}
.lw-toast .t.show{opacity:1;transform:translateX(0)}
</style>
</head>
<body class="h-full overflow-x-hidden">
<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
    <div class="relative z-10">
        <div class="relative min-h-[100dvh] w-full overflow-x-hidden overflow-y-auto">
            <div class="bec-slide mx-auto flex min-h-[100dvh] w-full max-w-[1000px] flex-col justify-center gap-4 px-6 py-10">
                <span class="kicker">Wrap-Up</span>
                <h1>What is a new word / expression have you learnt today?</h1>
                <div class="bec-slide-body">
<div class="lw-wrap">
  <div class="lw-grid">
    <div class="lw-guide">
      <p class="lw-guide-title">Your task</p>
      <ol class="lw-steps">
        <li class="lw-step"><span class="n">1</span><span class="txt">Write <strong>one new word or expression</strong> you learnt today.</span></li>
        <li class="lw-step"><span class="n">2</span><span class="txt">Write a <strong>sentence</strong> using it.</span></li>
      </ol>
      <div class="lw-examples">
        <div class="lw-ex"><b>Word / expression</b><i>&ldquo;undercooked&rdquo;</i></div>
        <div class="lw-ex"><b>My sentence</b><i>&ldquo;My steak was undercooked, so I sent it back.&rdquo;</i></div>
      </div>
    </div>

    <div class="lw-card">
      <div class="lw-head">
        <img src="https://bostonenglishcenter.com/template/img/avatars/4/malethumb.webp" alt="">
        <div>
          <h3>You</h3>
          <span>Student</span>
        </div>
      </div>
      <textarea id="lwArea" class="lw-area" placeholder="Write your new word / expression and a sentence here..."></textarea>
      <button id="lwBtn" class="lw-btn" type="button">Submit Answer</button>
    </div>
  </div>
</div>
<script>
(function(){
  var area = document.getElementById('lwArea');
  var btn = document.getElementById('lwBtn');
  if(!area || !btn) return;

  function update(){
    if(area.value.trim().length > 0) btn.classList.add('ready');
    else btn.classList.remove('ready');
  }
  area.addEventListener('input', update);

  btn.addEventListener('click', function(){
    if(area.value.trim().length === 0) return;
    area.value = '';
    update();
    var c = document.getElementById('lwToast');
    if(!c){ c = document.createElement('div'); c.id = 'lwToast'; c.className = 'lw-toast'; document.body.appendChild(c); }
    var t = document.createElement('div');
    t.className = 't';
    t.textContent = 'Answer posted!';
    c.appendChild(t);
    requestAnimationFrame(function(){ t.classList.add('show'); });
    setTimeout(function(){ t.classList.remove('show'); setTimeout(function(){ t.remove(); }, 300); }, 3000);
  });

  update();
})();
</script>
</div>
            </div>
        </div>
    </div>
</div>
</body>
</html>
`,
  /* Slide 14 */
  `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boston English Center</title>

    <link rel="preload" as="style" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <link rel="stylesheet" href="https://bostonenglishcenter.com/build/assets/simple-layout-ab13b28d.css" />
    <script src="https://bostonenglishcenter.com/template/core/dark-tailwind-storage.min.js"></script>
    <style>
        .bec-slide { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
        .bec-slide .kicker { display:inline-block; margin-bottom:.75rem; padding:.35rem .85rem; border-radius:9999px;
            font-size:.72rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:#fff;
            background:linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb); }
        .bec-slide h1 { margin:0 0 1.25rem; font-size:clamp(1.6rem,4vw,2.6rem); font-weight:900; line-height:1.1;
            letter-spacing:-.03em; background:linear-gradient(135deg,#4f46e5,#3b82f6); -webkit-background-clip:text;
            background-clip:text; color:transparent; }
        .bec-slide .lead { font-size:1.15rem; font-weight:700; color:#334155; }
        .bec-slide ul, .bec-slide ol { padding-inline-start:1.5rem; }
        .bec-slide li { margin:.4rem 0; line-height:1.6; }
        .bec-slide ul { list-style:disc; } .bec-slide ol { list-style:decimal; }
        .bec-slide li::marker { color:#4f46e5; font-weight:800; }
        .bec-slide table { width:100%; border-collapse:collapse; margin-top:.5rem; font-size:1rem; }
        .bec-slide th, .bec-slide td { border:1px solid #e2e8f0; padding:.55rem .75rem; text-align:left; vertical-align:top; }
        .bec-slide th { background:#eef2ff; font-weight:800; color:#3730a3; }
        .bec-slide .dialogue p { margin:.35rem 0; line-height:1.55; }
        .bec-slide .dialogue b { color:#4338ca; }
        .bec-slide .note { margin-top:1rem; font-style:italic; color:#64748b; }
        .dark .bec-slide .lead { color:#e2e8f0; }
        .dark .bec-slide th, .dark .bec-slide td { border-color:#475569; }
        .dark .bec-slide th { background:#312e5c; color:#c7d2fe; }
        .dark .bec-slide .dialogue b { color:#a5b4fc; }
        .dark .bec-slide .note { color:#94a3b8; }
    </style>
<style>
.wrap-grid{grid-template-columns:1fr}
@media (min-width:1024px){.wrap-grid{grid-template-columns:1.05fr 0.95fr}}
.wrap-figure{position:relative;overflow:hidden;border-radius:2rem;border:1px solid rgb(226 232 240 / .7);background:rgb(255 255 255 / .7);box-shadow:0 25px 50px -12px rgb(15 23 42 / .25);backdrop-filter:blur(16px);width:100%;max-width:420px;aspect-ratio:4/5;margin:0 auto}
@media (min-width:1024px){.wrap-figure{margin:0}}
.dark .wrap-figure{border-color:rgb(226 232 240 / .1);background:rgb(255 255 255 / .05);box-shadow:none}
.wrap-figure img{height:100%;width:100%;object-fit:cover}
.wrap-figure .wrap-figure-shade{position:absolute;inset:0;background:linear-gradient(to top,rgb(15 23 42 / .2),transparent)}
.dark .wrap-figure .wrap-figure-shade{background:linear-gradient(to top,rgb(2 6 23 / .5),transparent)}
.wrap-content{text-align:center}
@media (min-width:1024px){.wrap-content{text-align:left}}
.wrap-content h1{margin:1.25rem 0 0;font-size:clamp(1.9rem,4vw,3rem);font-weight:900;line-height:1.08;letter-spacing:-.03em;color:#0f172a}
.dark .wrap-content h1{color:#f1f5f9}
.wrap-content h1 .grad{background:linear-gradient(135deg,#4f46e5,#3b82f6);-webkit-background-clip:text;background-clip:text;color:transparent}
.wrap-content p{margin:1.25rem auto 0;max-width:480px;font-size:1.05rem;font-weight:700;line-height:1.45;color:#0f172a}
@media (min-width:1024px){.wrap-content p{margin-left:0}}
.dark .wrap-content p{color:#f1f5f9}
.wrap-cta{margin:2rem auto 0;display:flex;width:fit-content;align-items:center;gap:.75rem;border-radius:1rem;border:1px solid rgb(199 210 254 / .7);background:rgb(238 242 255 / .8);padding:.75rem 1rem;color:#4338ca}
@media (min-width:1024px){.wrap-cta{margin-left:0}}
.dark .wrap-cta{border-color:rgb(129 140 248 / .3);background:rgb(99 102 241 / .1);color:#a5b4fc}
.wrap-cta .wrap-cta-icon{display:inline-flex;height:2.5rem;width:2.5rem;align-items:center;justify-content:center;border-radius:.75rem;background:rgb(255 255 255 / .8)}
.dark .wrap-cta .wrap-cta-icon{background:rgb(255 255 255 / .1)}
.wrap-cta .wrap-cta-icon svg{height:1.25rem;width:1.25rem}
.wrap-cta span.wrap-cta-text{font-size:1rem;font-weight:800}
.wrap-next{margin-top:1.5rem;display:inline-flex;align-items:center;justify-content:center;gap:.5rem;border-radius:.75rem;background:#dc2626;padding:.75rem 1.5rem;font-size:1rem;font-weight:800;color:#fff;box-shadow:0 10px 15px -3px rgb(220 38 38 / .2);text-decoration:none;transition:background .15s}
.wrap-next:hover{background:#b91c1c}
.dark .wrap-next{background:#ef4444}
.dark .wrap-next:hover{background:#dc2626}
.wrap-next svg{height:1.25rem;width:1.25rem;flex-shrink:0}
</style>
</head>
<body class="h-full overflow-x-hidden">
<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
    <div class="relative z-10">
        <div class="min-h-[100dvh] overflow-x-hidden overflow-y-auto">
            <main class="mx-auto flex min-h-[100dvh] w-full max-w-[1200px] items-center px-6 py-10 lg:px-16 lg:py-14">
                <section class="wrap-grid grid w-full items-center gap-10 lg:gap-16">
                    <figure class="wrap-figure">
                        <img src="https://s3.us-east-1.amazonaws.com/bostenenglishcenter.com-bucket/slider/A1/Beginner/chapter-1/img/wrapUp.webp?v=1.1" alt="Adults and a child share a drawing and talk around a table, including a man using a wheelchair.">
                        <div class="wrap-figure-shade"></div>
                    </figure>

                    <div class="wrap-content">
                        <h1>What new <span class="grad">word or expression</span> did you learn today?</h1>

                        <p>Reflection helps lock in new vocabulary. Share your favorite takeaway from today's interactive session!</p>

                        <div class="wrap-cta">
                            <span class="wrap-cta-icon">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
                                </svg>
                            </span>
                            <span class="wrap-cta-text">Let's talk about it!</span>
                        </div>

                        <a id="next-lesson-link" href="https://bostonenglishcenter.com/free-english-materials/my-information-and-my-resume" target="_top" class="wrap-next">
                            <span data-next-lesson-label>Next lesson</span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <path d="M5 12h14m-6-6 6 6-6 6"></path>
                            </svg>
                        </a>
                    </div>
                </section>
            </main>
        </div>
    </div>
</div>
<script>
(function(){
  try {
    var configElement = window.parent.document.getElementById('reader-config');
    var config = JSON.parse((configElement && configElement.textContent) || '{}');
    if (!config.nextLessonUrl) return;
    var link = document.getElementById('next-lesson-link');
    if (!link) return;
    link.href = config.nextLessonUrl;
    var label = link.querySelector('[data-next-lesson-label]');
    if (label) label.textContent = config.nextLessonLabel || 'Next lesson';
  } catch (error) {
    // Only show free-lesson navigation inside its reader.
  }
})();
</script>
</body>
</html>
`,
];
