import React, { useEffect, useRef } from 'react';

const markup = `
<aside class="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-surface-container-low z-50 flex-col pt-space-lg pb-space-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] transition-all duration-300" id="sidebar"><div class="px-space-lg mb-space-xl flex items-center justify-between"><div class="flex items-center gap-space-sm"><img alt="ComputeLess Logo" class="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaNv1_Yc4y5D6L5z1ZiwuKxyJiFfN33_KQbZj4bj7Eym6oqCXOFEk5-8eFfE7gH2vP2DIJU0BzuY_uwX80G9OKsjZi55d6JjbKJuiUzqwLwJqzUYp3QOIwQQwC39P09-rR11cN4s7rknUN0qUy0sC4EMgTepCrAO6do6xNTqo0VRkgZz-JWOa1xP6580ZRGF33aRKfpkKfa9DYtpEp2neFo2gZH16cWqtr5mE7Fm-T"/><span class="font-title-md text-title-md text-primary tracking-tight">ComputeLess</span></div><button aria-label="Collapse sidebar" class="p-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" type="button"><span class="material-symbols-outlined text-[20px]">dock_to_right</span></button></div><nav class="flex-1 px-space-md space-y-space-xs" data-active-classes="bg-primary-container text-on-primary-container font-bold rounded-lg"><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="dashboard" href="#"><span class="material-symbols-outlined text-[20px]">dashboard</span><span>Dashboard</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="ai-agent" href="#"><span class="material-symbols-outlined text-[20px]">auto_awesome</span><span>AI Agent</span></a><a aria-current="page" class="flex items-center gap-space-sm px-space-md py-space-sm transition-colors bg-primary-container text-on-primary-container font-bold rounded-lg" data-path="insights" href="#"><span class="material-symbols-outlined text-[20px]">insights</span><span>Insights</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="challenges" href="#"><span class="material-symbols-outlined text-[20px]">flag</span><span>Challenges</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="achievements" href="#"><span class="material-symbols-outlined text-[20px]">military_tech</span><span>Achievements</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="wallet" href="#"><span class="material-symbols-outlined text-[20px]">account_balance_wallet</span><span>Wallet</span></a></nav><div class="px-space-lg pt-space-md"><p class="font-label-sm text-label-sm text-on-surface-variant">Think smarter. Compute less.</p></div></aside><div class="lg:pl-64"><header class="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40"><div class="h-full w-full px-margin flex items-center justify-between gap-gutter"><div class="flex items-center gap-space-md"><div class="flex lg:hidden items-center gap-space-sm"><img alt="ComputeLess Logo" class="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaNv1_Yc4y5D6L5z1ZiwuKxyJiFfN33_KQbZj4bj7Eym6oqCXOFEk5-8eFfE7gH2vP2DIJU0BzuY_uwX80G9OKsjZi55d6JjbKJuiUzqwLwJqzUYp3QOIwQQwC39P09-rR11cN4s7rknUN0qUy0sC4EMgTepCrAO6do6xNTqo0VRkgZz-JWOa1xP6580ZRGF33aRKfpkKfa9DYtpEp2neFo2gZH16cWqtr5mE7Fm-T"/><span class="font-title-md text-title-md text-primary">ComputeLess</span></div><div class="hidden sm:flex items-center gap-space-sm px-space-md py-space-xs rounded-lg bg-surface-container-low text-on-surface-variant w-64"><span class="material-symbols-outlined text-[18px]">search</span><span class="font-body-sm text-body-sm">Search compute metrics...</span></div></div><div class="flex items-center gap-space-md"><button aria-label="Notifications" class="relative p-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" type="button"><span class="material-symbols-outlined text-[22px]">notifications</span><span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary"></span></button><button class="flex items-center gap-space-sm px-space-sm py-space-xs rounded-lg hover:bg-surface-container-high text-on-surface transition-colors" type="button"><img alt="Profile" class="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqouy8W0otip0PMWC6RAjIOwIwyOR-i0J7wRvqQfYtiPmpoTaXfx4aewjGL0ZyNvSyIFa-MfARgE91MK2nXObWPMrXeKg_HiPzNHF6XXyCLWiuZP9iMYudlATL4-NBXatv0WUSqrWIxag8kSH0NrMZ2oTSgarHUSAUTN97VhjZHukAWD6hWTd6a0oSH12ER1mt-BFABYpNf6_hQSvSAWxvcU-OzhbEkNUXyfvNFflr"/><span class="hidden sm:inline font-label-lg text-label-lg text-on-surface">Alex</span><span class="material-symbols-outlined text-[18px] text-on-surface-variant">expand_more</span></button></div></div></header><main class="relative pt-16 pb-20 lg:pb-space-xl bg-surface min-h-screen"><div class="w-full px-margin py-space-lg"><div class="flex flex-col w-full">
<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-space-md mb-space-xl">
<div class="flex flex-col gap-space-xs">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">01 / TELEMETRY &amp; PATTERNS</span>
<h1 class="font-headline-lg text-headline-lg text-on-surface">Usage Insights</h1>
</div>
<div aria-label="Timeframe selector" class="inline-flex items-center p-space-xs rounded-xl bg-surface-container-low self-start sm:self-auto" role="group">
<button class="px-space-md py-space-xs rounded-lg font-label-lg text-label-lg bg-primary text-on-primary shadow-sm transition-all" id="btn-week" onclick="setTimeframe('week')" type="button">This Week</button>
<button class="px-space-md py-space-xs rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all" id="btn-month" onclick="setTimeframe('month')" type="button">Last 30 Days</button>
</div>
</div>
<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-space-xl">
<div class="lg:col-span-7 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
<div class="flex flex-wrap items-start justify-between gap-space-md mb-space-lg">
<div>
<h2 class="font-headline-sm text-headline-sm text-on-surface">AI Usage Trends &amp; Daily Patterns</h2>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs" id="trend-subtitle">Daily prompt volume vs. optimized compute baseline (Mon – Sun)</p>
</div>
<span class="inline-flex items-center gap-1.5 px-space-sm py-space-xs rounded-lg bg-secondary-container/40 text-on-secondary-container font-label-md text-label-md" id="trend-badge">
<span class="material-symbols-outlined text-[16px]">trending_down</span>
<span>18% fewer tokens</span>
</span>
</div>
<div class="relative w-full h-56 flex flex-col justify-end">
<svg class="w-full h-full overflow-visible" preserveaspectratio="none" viewbox="0 0 600 180">
<defs>
<lineargradient id="areaGrad" x1="0" x2="0" y1="0" y2="1">
<stop offset="0%" stop-color="currentColor" stop-opacity="0.22"></stop>
<stop offset="100%" stop-color="currentColor" stop-opacity="0.0"></stop>
</lineargradient>
</defs>
<g class="text-secondary">
<path d="M0,120 C60,110 100,65 150,75 C200,85 240,40 300,55 C360,70 420,95 480,60 C530,35 560,45 600,30 L600,180 L0,180 Z" fill="url(#areaGrad)" id="trend-area"></path>
<path d="M0,120 C60,110 100,65 150,75 C200,85 240,40 300,55 C360,70 420,95 480,60 C530,35 560,45 600,30" fill="none" id="trend-line" stroke="currentColor" stroke-linecap="round" stroke-width="3"></path>
<circle cx="150" cy="75" fill="currentColor" r="4"></circle>
<circle cx="300" cy="55" fill="currentColor" r="4"></circle>
<circle cx="480" cy="60" fill="currentColor" r="4"></circle>
<circle class="text-primary" cx="600" cy="30" fill="currentColor" r="5"></circle>
</g>
</svg>
<div class="flex justify-between pt-space-sm font-label-sm text-label-sm text-on-surface-variant" id="trend-x-labels">
<span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
</div>
</div>
</div>
<div class="lg:col-span-5 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
<div class="flex items-start justify-between gap-space-sm mb-space-lg">
<div>
<h2 class="font-headline-sm text-headline-sm text-on-surface">Weekly Comparison</h2>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">Efficient vs. repetitive prompt ratio</p>
</div>
<div class="flex items-center gap-space-md font-label-sm text-label-sm text-on-surface-variant">
<span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-secondary"></span>Efficient</span>
<span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-surface-container-highest"></span>Repetitive</span>
</div>
</div>
<div class="grid grid-cols-7 gap-space-sm items-end h-44 pt-space-md" id="bar-chart">
<div class="flex flex-col items-center gap-space-xs h-full justify-end">
<div class="w-full flex flex-col justify-end gap-1 h-32">
<div class="w-full rounded-t bg-surface-container-highest transition-all duration-500" style="height: 28%"></div>
<div class="w-full rounded-b bg-secondary transition-all duration-500" style="height: 52%"></div>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant">M</span>
</div>
<div class="flex flex-col items-center gap-space-xs h-full justify-end">
<div class="w-full flex flex-col justify-end gap-1 h-32">
<div class="w-full rounded-t bg-surface-container-highest transition-all duration-500" style="height: 20%"></div>
<div class="w-full rounded-b bg-secondary transition-all duration-500" style="height: 64%"></div>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant">T</span>
</div>
<div class="flex flex-col items-center gap-space-xs h-full justify-end">
<div class="w-full flex flex-col justify-end gap-1 h-32">
<div class="w-full rounded-t bg-surface-container-highest transition-all duration-500" style="height: 36%"></div>
<div class="w-full rounded-b bg-secondary transition-all duration-500" style="height: 44%"></div>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant">W</span>
</div>
<div class="flex flex-col items-center gap-space-xs h-full justify-end">
<div class="w-full flex flex-col justify-end gap-1 h-32">
<div class="w-full rounded-t bg-surface-container-highest transition-all duration-500" style="height: 16%"></div>
<div class="w-full rounded-b bg-secondary transition-all duration-500" style="height: 72%"></div>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant">T</span>
</div>
<div class="flex flex-col items-center gap-space-xs h-full justify-end">
<div class="w-full flex flex-col justify-end gap-1 h-32">
<div class="w-full rounded-t bg-surface-container-highest transition-all duration-500" style="height: 12%"></div>
<div class="w-full rounded-b bg-secondary transition-all duration-500" style="height: 78%"></div>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant">F</span>
</div>
<div class="flex flex-col items-center gap-space-xs h-full justify-end">
<div class="w-full flex flex-col justify-end gap-1 h-32">
<div class="w-full rounded-t bg-surface-container-highest transition-all duration-500" style="height: 10%"></div>
<div class="w-full rounded-b bg-secondary transition-all duration-500" style="height: 40%"></div>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant">S</span>
</div>
<div class="flex flex-col items-center gap-space-xs h-full justify-end">
<div class="w-full flex flex-col justify-end gap-1 h-32">
<div class="w-full rounded-t bg-surface-container-highest transition-all duration-500" style="height: 8%"></div>
<div class="w-full rounded-b bg-secondary transition-all duration-500" style="height: 46%"></div>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant">S</span>
</div>
</div>
<div class="mt-space-md pt-space-sm flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
<span>Peak efficiency on Friday</span>
<span class="font-label-lg text-label-lg text-secondary">78% optimal</span>
</div>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-space-xl">
<div class="md:col-span-5 bg-primary text-on-primary rounded-xl p-space-lg shadow-md flex flex-col justify-between">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed-dim">Sustainability Estimate</span>
<span class="material-symbols-outlined text-secondary-fixed text-[22px]">eco</span>
</div>
<div class="my-space-md">
<div class="font-display-lg text-display-lg text-on-primary" id="carbon-metric">14.2 kg</div>
<p class="font-body-sm text-body-sm text-primary-fixed mt-space-xs">Estimated CO₂e avoided through concise prompting</p>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex justify-between font-label-sm text-label-sm text-primary-fixed-dim">
<span>Compute Impact Meter</span>
<span>38% saved</span>
</div>
<div class="w-full h-2 rounded-full bg-primary-container overflow-hidden flex">
<div class="h-full bg-secondary-fixed" style="width: 62%"></div>
<div class="h-full bg-tertiary-fixed" style="width: 38%"></div>
</div>
</div>
</div>
<div class="md:col-span-3 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col items-center justify-center text-center">
<div class="relative w-24 h-24 flex items-center justify-center mb-space-sm">
<svg class="w-full h-full -rotate-90" viewbox="0 0 100 100">
<circle class="text-surface-container-high" cx="50" cy="50" fill="none" r="42" stroke="currentColor" stroke-width="8"></circle>
<circle class="text-secondary" cx="50" cy="50" fill="none" r="42" stroke="currentColor" stroke-dasharray="263.89" stroke-dashoffset="42.22" stroke-linecap="round" stroke-width="8"></circle>
</svg>
<span class="absolute font-headline-md text-headline-md text-on-surface" id="efficiency-score">84</span>
</div>
<div class="font-title-md text-title-md text-on-surface">Efficiency Score</div>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">Top 15% of workspace</p>
</div>
<div class="md:col-span-4 bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between relative overflow-hidden">
<div class="absolute left-0 top-0 bottom-0 w-1 bg-secondary"></div>
<div class="pl-space-sm">
<div class="flex items-center gap-space-xs text-secondary font-label-md text-label-md mb-space-xs">
<span class="material-symbols-outlined text-[18px]">auto_awesome</span>
<span>AI Efficiency Suggestion</span>
</div>
<h3 class="font-title-md text-title-md text-on-surface">Batch your morning code reviews</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">You sent 6 separate syntax checks between 9:00 and 10:00 AM. Combining them saves ~1,400 tokens daily.</p>
</div>
<div class="pl-space-sm mt-space-md">
<button class="px-space-md py-space-xs rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg shadow-sm hover:bg-surface-container-high transition-colors" onclick="this.textContent='Tip Saved ✓'; this.classList.add('bg-secondary','text-on-secondary');" type="button">Save Habit</button>
</div>
</div>
</div>
<div class="flex flex-col gap-space-md mb-space-xl">
<div class="flex flex-col gap-space-xs">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">02 / OPTIMIZATION</span>
<h2 class="font-headline-md text-headline-md text-on-surface">Where you could improve</h2>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
<div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex items-start gap-space-md hover:shadow-md transition-shadow">
<div class="w-10 h-10 rounded-lg bg-secondary-container/40 text-on-secondary-container flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[22px]">layers</span>
</div>
<div class="flex-1 min-w-0">
<div class="flex items-center justify-between gap-space-sm">
<h3 class="font-title-md text-title-md text-on-surface">Consolidate repetitive requests</h3>
<span class="px-space-sm py-0.5 rounded bg-secondary-container/40 text-on-secondary-container font-label-sm text-label-sm shrink-0">High Impact</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mt-space-xs">Batch related questions into a single structured prompt instead of sending multiple sequential follow-ups.</p>
</div>
</div>
<div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex items-start gap-space-md hover:shadow-md transition-shadow">
<div class="w-10 h-10 rounded-lg bg-primary-fixed/60 text-on-primary-fixed-variant flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[22px]">forum</span>
</div>
<div class="flex-1 min-w-0">
<div class="flex items-center justify-between gap-space-sm">
<h3 class="font-title-md text-title-md text-on-surface">Reuse context instead of starting over</h3>
<span class="px-space-sm py-0.5 rounded bg-secondary-container/40 text-on-secondary-container font-label-sm text-label-sm shrink-0">High Impact</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mt-space-xs">Continue existing threads rather than re-explaining background, constraints, and codebase structure.</p>
</div>
</div>
<div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex items-start gap-space-md hover:shadow-md transition-shadow">
<div class="w-10 h-10 rounded-lg bg-tertiary-fixed/40 text-on-tertiary-fixed-variant flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[22px]">psychology</span>
</div>
<div class="flex-1 min-w-0">
<div class="flex items-center justify-between gap-space-sm">
<h3 class="font-title-md text-title-md text-on-surface">Use AI only when it adds meaningful value</h3>
<span class="px-space-sm py-0.5 rounded bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm shrink-0">Medium Impact</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mt-space-xs">Reserve heavy reasoning models for complex architecture, debugging, and synthesis tasks.</p>
</div>
</div>
<div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex items-start gap-space-md hover:shadow-md transition-shadow">
<div class="w-10 h-10 rounded-lg bg-surface-container-high text-on-surface flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[22px]">bolt</span>
</div>
<div class="flex-1 min-w-0">
<div class="flex items-center justify-between gap-space-sm">
<h3 class="font-title-md text-title-md text-on-surface">Prefer lightweight solutions for simple tasks</h3>
<span class="px-space-sm py-0.5 rounded bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm shrink-0">Medium Impact</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mt-space-xs">Use local search, IDE snippets, or smaller models for quick syntax lookups and formatting.</p>
</div>
</div>
</div>
</div>
<div class="bg-surface-container-low rounded-xl p-space-md flex items-start sm:items-center gap-space-md text-on-surface-variant">
<span class="material-symbols-outlined text-[20px] shrink-0 text-primary">info</span>
<p class="font-body-sm text-body-sm">Environmental impact calculations are illustrative estimates and depend on assumptions and available data. They do not represent direct carbon measurements.</p>
</div>
</div>
</div></main></div><nav class="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface/90 backdrop-blur-xl shadow-[0_-1px_8px_rgba(0,0,0,0.04)] z-50 flex items-center justify-around px-space-sm" data-active-classes="text-primary font-bold"><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="dashboard" href="#"><span class="material-symbols-outlined text-[20px]">dashboard</span><span class="font-label-sm text-label-sm">Dashboard</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="ai-agent" href="#"><span class="material-symbols-outlined text-[20px]">auto_awesome</span><span class="font-label-sm text-label-sm">AI Agent</span></a><a aria-current="page" class="flex flex-col items-center justify-center gap-0.5 text-primary font-bold" data-path="insights" href="#"><span class="material-symbols-outlined text-[20px]">insights</span><span class="font-label-sm text-label-sm">Insights</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="challenges" href="#"><span class="material-symbols-outlined text-[20px]">flag</span><span class="font-label-sm text-label-sm">Challenges</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="achievements" href="#"><span class="material-symbols-outlined text-[20px]">military_tech</span><span class="font-label-sm text-label-sm">Awards</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="wallet" href="#"><span class="material-symbols-outlined text-[20px]">account_balance_wallet</span><span class="font-label-sm text-label-sm">Wallet</span></a></nav>
`;

export default function Insights() {
  const root = useRef(null);
  useEffect(() => {
    // Stitch's original page behavior scripts are not yet Reactified.
    // Markup is preserved here so we can wire interactions safely in the next step.
  }, []);
  return <div ref={root} dangerouslySetInnerHTML={{ __html: markup }} />;
}
