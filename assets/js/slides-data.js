/* Slide content for the A2 Advanced Unit 4 lesson reader.
 * Each entry is the full HTML document rendered inside a slide iframe.
 * Edit a slide's HTML here to change what that slide shows.
 */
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
                <h1>Match the words with their definitions</h1>
                <div class="bec-slide-body">
<table>
<thead><tr><th>A</th><th>B</th></tr></thead>
<tbody>
<tr><td>1. undercooked</td><td>a. to give something</td></tr>
<tr><td>2. chef</td><td>b. waiting calmly</td></tr>
<tr><td>3. patience</td><td>c. not cooked enough</td></tr>
<tr><td>4. offer</td><td>d. the paper showing the total cost</td></tr>
<tr><td>5. bill</td><td>e. the main cook in a restaurant</td></tr>
</tbody>
</table>
<p><b>Answers:</b> 1 &rarr; c &nbsp; 2 &rarr; e &nbsp; 3 &rarr; b &nbsp; 4 &rarr; a &nbsp; 5 &rarr; d</p>
</div>
            </div>
        </div>
    </div>
</div>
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
                <span class="kicker">Handling Complaints About Food Orders</span>
                <h1>Restaurant Problems</h1>
                <div class="bec-slide-body">
<div class="dialogue">
<p><b>A &ndash; Customer:</b> Excuse me. I think there&rsquo;s a mistake with my order.</p>
<p><b>B &ndash; Waiter:</b> I&rsquo;m sorry about that. What seems to be the problem?</p>
<p><b>A &ndash; Customer:</b> I ordered the chicken sandwich, but this looks like beef.</p>
<p><b>B &ndash; Waiter:</b> Let me check your order. You&rsquo;re right. That is beef. I apologize.</p>
<p><b>A &ndash; Customer:</b> It&rsquo;s okay. Can I please get the chicken sandwich instead?</p>
<p><b>B &ndash; Waiter:</b> Of course. I&rsquo;ll take this back and bring the correct one right away.</p>
<p><b>A &ndash; Customer:</b> Also, could I get some extra napkins, please?</p>
<p><b>B &ndash; Waiter:</b> Sure. I&rsquo;ll bring napkins with your sandwich.</p>
<p><b>A &ndash; Customer:</b> Is the chicken sandwich spicy?</p>
<p><b>B &ndash; Waiter:</b> No, it&rsquo;s not spicy. It&rsquo;s made with a mild sauce.</p>
<p><b>A &ndash; Customer:</b> That sounds good. I&rsquo;m looking forward to it.</p>
</div>
<p class="note">After watching the video, practise reading it and role-play it.</p>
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
                <span class="kicker">Listening</span>
                <h1>Undercooked Steak Surprise</h1>
                <div class="bec-slide-body">
<div class="dialogue">
<p><b>Customer:</b> Excuse me, I ordered my steak medium, but it&rsquo;s almost rare.</p>
<p><b>Waiter:</b> I apologize for that. Would you like me to have it cooked a bit more?</p>
<p><b>Customer:</b> Yes, I would appreciate that. Thank you.</p>
<p><b>Waiter:</b> No problem. I&rsquo;ll take it back to the kitchen right away.</p>
<p><b>Customer:</b> Thanks. While you&rsquo;re at it, could you also bring me some fresh fries?</p>
<p><b>Waiter:</b> Certainly, I&rsquo;ll have everything sorted for you as quickly as possible.</p>
</div>
<p><b>Listen and choose the correct answer.</b></p>
<ol>
  <li>How did the customer want the steak cooked?<br>a) Rare &nbsp; b) Medium &nbsp; c) Well done<br><b>Answer: b) Medium</b></li>
  <li>What was wrong with the steak?<br>a) It was cold &nbsp; b) It was burned &nbsp; c) It was almost rare<br><b>Answer: c) It was almost rare</b></li>
  <li>What did the waiter do?<br>a) Ignored the customer &nbsp; b) Apologized and offered help &nbsp; c) Changed the table<br><b>Answer: b) Apologized and offered help</b></li>
  <li>What else did the customer ask for?<br>a) Salad &nbsp; b) Soup &nbsp; c) Fresh fries<br><b>Answer: c) Fresh fries</b></li>
  <li>Where would the waiter take the steak?<br>a) To the manager &nbsp; b) To the kitchen &nbsp; c) To another customer<br><b>Answer: b) To the kitchen</b></li>
</ol>
</div>
            </div>
        </div>
    </div>
</div>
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
<table>
<thead><tr><th>Word / Phrase</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>medium steak</td><td>cooked in the middle level (not rare, not well done)</td></tr>
<tr><td>rare</td><td>meat that is cooked very lightly</td></tr>
<tr><td>apologize</td><td>to say sorry</td></tr>
<tr><td>appreciate</td><td>to be thankful for something</td></tr>
<tr><td>kitchen</td><td>the place where food is prepared</td></tr>
<tr><td>fresh fries</td><td>newly cooked potato fries</td></tr>
<tr><td>certainly</td><td>of course / definitely</td></tr>
<tr><td>sorted</td><td>fixed or arranged correctly</td></tr>
<tr><td>right away</td><td>immediately</td></tr>
<tr><td>as quickly as possible</td><td>very fast</td></tr>
</tbody>
</table>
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

</head>
<body class="h-full overflow-x-hidden">
<div class="slide-layout slide-theme-default isolate relative min-h-[100dvh] overflow-x-hidden overflow-y-auto">
    <div class="relative z-10">
        <div class="relative min-h-[100dvh] w-full overflow-x-hidden overflow-y-auto">
            <div class="bec-slide mx-auto flex min-h-[100dvh] w-full max-w-[900px] flex-col justify-center gap-4 px-6 py-10">
                <span class="kicker">New Language</span>
                <h1>Useful expressions</h1>
                <div class="bec-slide-body">
<ul>
  <li>This dish is too spicy.</li>
  <li>There&rsquo;s a mistake with my order.</li>
  <li>The chicken sandwich is too spicy.</li>
  <li>The food is completely cold.</li>
  <li>The steak is overcooked.</li>
  <li>The steak is undercooked.</li>
  <li>This is the wrong order.</li>
</ul>
</div>
            </div>
        </div>
    </div>
</div>
</body>
</html>
`,
];
