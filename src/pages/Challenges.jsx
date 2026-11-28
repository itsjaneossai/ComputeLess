import React, { useEffect, useRef } from 'react';

const markup = `
<aside class="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-surface-container-low z-50 flex-col pt-space-lg pb-space-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] transition-all duration-300" id="sidebar"><div class="px-space-lg mb-space-xl flex items-center justify-between"><div class="flex items-center gap-space-sm"><img alt="ComputeLess Logo" class="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaNv1_Yc4y5D6L5z1ZiwuKxyJiFfN33_KQbZj4bj7Eym6oqCXOFEk5-8eFfE7gH2vP2DIJU0BzuY_uwX80G9OKsjZi55d6JjbKJuiUzqwLwJqzUYp3QOIwQQwC39P09-rR11cN4s7rknUN0qUy0sC4EMgTepCrAO6do6xNTqo0VRkgZz-JWOa1xP6580ZRGF33aRKfpkKfa9DYtpEp2neFo2gZH16cWqtr5mE7Fm-T"/><span class="font-title-md text-title-md text-primary tracking-tight">ComputeLess</span></div><button aria-label="Collapse sidebar" class="p-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" type="button"><span class="material-symbols-outlined text-[20px]">dock_to_right</span></button></div><nav class="flex-1 px-space-md space-y-space-xs" data-active-classes="bg-primary-container text-on-primary-container font-bold rounded-lg"><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="dashboard" href="#"><span class="material-symbols-outlined text-[20px]">dashboard</span><span>Dashboard</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="ai-agent" href="#"><span class="material-symbols-outlined text-[20px]">auto_awesome</span><span>AI Agent</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="insights" href="#"><span class="material-symbols-outlined text-[20px]">insights</span><span>Insights</span></a><a aria-current="page" class="flex items-center gap-space-sm px-space-md py-space-sm transition-colors bg-primary-container text-on-primary-container font-bold rounded-lg" data-path="challenges" href="#"><span class="material-symbols-outlined text-[20px]">flag</span><span>Challenges</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="achievements" href="#"><span class="material-symbols-outlined text-[20px]">military_tech</span><span>Achievements</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="wallet" href="#"><span class="material-symbols-outlined text-[20px]">account_balance_wallet</span><span>Wallet</span></a></nav><div class="px-space-lg pt-space-md"><p class="font-label-sm text-label-sm text-on-surface-variant">Think smarter. Compute less.</p></div></aside><div class="lg:pl-64"><header class="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40"><div class="h-full w-full px-margin flex items-center justify-between gap-gutter"><div class="flex items-center gap-space-md"><div class="flex lg:hidden items-center gap-space-sm"><img alt="ComputeLess Logo" class="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaNv1_Yc4y5D6L5z1ZiwuKxyJiFfN33_KQbZj4bj7Eym6oqCXOFEk5-8eFfE7gH2vP2DIJU0BzuY_uwX80G9OKsjZi55d6JjbKJuiUzqwLwJqzUYp3QOIwQQwC39P09-rR11cN4s7rknUN0qUy0sC4EMgTepCrAO6do6xNTqo0VRkgZz-JWOa1xP6580ZRGF33aRKfpkKfa9DYtpEp2neFo2gZH16cWqtr5mE7Fm-T"/><span class="font-title-md text-title-md text-primary">ComputeLess</span></div><div class="hidden sm:flex items-center gap-space-sm px-space-md py-space-xs rounded-lg bg-surface-container-low text-on-surface-variant w-64"><span class="material-symbols-outlined text-[18px]">search</span><span class="font-body-sm text-body-sm">Search compute metrics...</span></div></div><div class="flex items-center gap-space-md"><button aria-label="Notifications" class="relative p-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" type="button"><span class="material-symbols-outlined text-[22px]">notifications</span><span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary"></span></button><button class="flex items-center gap-space-sm px-space-sm py-space-xs rounded-lg hover:bg-surface-container-high text-on-surface transition-colors" type="button"><img alt="Profile" class="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqouy8W0otip0PMWC6RAjIOwIwyOR-i0J7wRvqQfYtiPmpoTaXfx4aewjGL0ZyNvSyIFa-MfARgE91MK2nXObWPMrXeKg_HiPzNHF6XXyCLWiuZP9iMYudlATL4-NBXatv0WUSqrWIxag8kSH0NrMZ2oTSgarHUSAUTN97VhjZHukAWD6hWTd6a0oSH12ER1mt-BFABYpNf6_hQSvSAWxvcU-OzhbEkNUXyfvNFflr"/><span class="hidden sm:inline font-label-lg text-label-lg text-on-surface">Alex</span><span class="material-symbols-outlined text-[18px] text-on-surface-variant">expand_more</span></button></div></div></header><main class="relative pt-16 pb-20 lg:pb-space-xl bg-surface min-h-screen"><div class="w-full px-margin py-space-lg"><div class="flex flex-col w-full gap-space-xl">
<section class="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
<div class="flex flex-col gap-space-xs">
<div class="flex items-center gap-space-sm">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Mindful Habits</span>
<span class="text-on-surface-variant/40">•</span>
<span class="font-label-sm text-label-sm text-on-surface-variant">Week 14</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-on-surface">Sustainability Challenges</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant">Build mindful AI habits at your own pace.</p>
</div>
<div class="flex items-center gap-space-md bg-surface-container-low px-space-md py-space-sm rounded-xl">
<div class="flex items-center gap-space-sm">
<span class="material-symbols-outlined text-secondary text-[20px]" style="font-variation-settings: 'FILL' 1;">eco</span>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-on-surface-variant">Active Streaks</span>
<span class="font-title-md text-title-md text-on-surface">2 of 4</span>
</div>
</div>
<div class="w-px h-8 bg-outline-variant/40"></div>
<div class="flex items-center gap-space-sm">
<span class="material-symbols-outlined text-primary text-[20px]" style="font-variation-settings: 'FILL' 1;">military_tech</span>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-on-surface-variant">Badges Earned</span>
<span class="font-title-md text-title-md text-on-surface">3</span>
</div>
</div>
</div>
</section>
<section class="relative overflow-hidden rounded-xl bg-primary-container text-on-primary p-space-lg md:p-space-xl shadow-md">
<div class="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-secondary/20 blur-3xl pointer-events-none"></div>
<div class="absolute right-8 bottom-0 opacity-15 pointer-events-none hidden lg:block">
<svg class="text-secondary-fixed" fill="none" height="120" viewbox="0 0 260 120" width="260" xmlns="http://www.w3.org/2000/svg">
<path d="M0 95C32 95 45 45 80 55C115 65 130 20 165 30C200 40 220 10 260 15V120H0V95Z" fill="currentColor"></path>
</svg>
</div>
<div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
<div class="lg:col-span-8 flex flex-col gap-space-md">
<div class="flex flex-wrap items-center gap-space-sm">
<span class="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
<span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            Featured Weekly Community Challenge
          </span>
<span class="font-label-md text-label-md text-on-primary-container">4 days remaining</span>
</div>
<div class="flex flex-col gap-space-xs">
<h2 class="font-headline-md text-headline-md text-on-primary">Community Sprint: 10,000 Mindful Prompts</h2>
<p class="font-body-md text-body-md text-primary-fixed">Join 1,240+ students, developers, and creators this week.</p>
</div>
<div class="flex flex-col gap-space-xs max-w-xl pt-space-xs">
<div class="flex items-center justify-between font-label-md text-label-md">
<span class="text-primary-fixed">7,420 / 10,000 mindful prompts</span>
<span class="text-secondary-fixed font-semibold">74%</span>
</div>
<div class="w-full h-2.5 rounded-full bg-primary overflow-hidden">
<div class="h-full rounded-full bg-secondary-fixed transition-all duration-700" style="width: 74%"></div>
</div>
</div>
</div>
<div class="lg:col-span-4 flex lg:justify-end">
<button class="inline-flex items-center justify-center gap-space-sm px-space-lg py-3 rounded-lg bg-secondary-fixed text-on-secondary-fixed hover:bg-secondary-fixed-dim font-label-lg text-label-lg transition-all shadow-sm" id="join-community-btn" type="button">
<span class="material-symbols-outlined text-[20px]">group_add</span>
<span>Join Community Challenge</span>
</button>
</div>
</div>
</section>
<section class="flex flex-col gap-space-md">
<div class="flex items-center justify-between">
<h2 class="font-headline-sm text-headline-sm text-on-surface">Personal Challenges</h2>
<span class="font-label-md text-label-md text-on-surface-variant">4 available</span>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
<article class="challenge-card flex flex-col justify-between gap-space-lg p-space-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all">
<div class="flex flex-col gap-space-md">
<div class="flex items-start justify-between gap-space-md">
<div class="flex items-center gap-space-sm">
<span class="px-space-sm py-1 rounded-lg bg-secondary-fixed/50 text-on-secondary-fixed font-label-sm text-label-sm">Beginner</span>
<span class="font-label-md text-label-md text-on-surface-variant">3-day challenge</span>
</div>
<div class="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary">
<span class="material-symbols-outlined text-[22px]">psychology</span>
</div>
</div>
<div class="flex flex-col gap-space-xs">
<h3 class="font-title-md text-title-md text-on-surface">Think Before You Prompt</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Consolidate related questions.</p>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center justify-between font-label-md text-label-md">
<span class="text-on-surface-variant">Progress</span>
<span class="progress-text text-on-surface font-semibold" data-current="2" data-total="3">2/3 days</span>
</div>
<div class="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
<div class="progress-bar h-full rounded-full bg-secondary transition-all duration-500" style="width: 66.67%"></div>
</div>
</div>
</div>
<div class="flex items-center justify-between gap-space-md pt-space-sm">
<div class="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[16px] text-secondary" style="font-variation-settings: 'FILL' 1;">workspace_premium</span>
<span>Thoughtful Prompter</span>
</div>
<button class="challenge-action-btn inline-flex items-center gap-1.5 px-space-md py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg transition-colors" type="button">
<span>Continue</span>
<span class="material-symbols-outlined text-[18px]">arrow_forward</span>
</button>
</div>
</article>
<article class="challenge-card flex flex-col justify-between gap-space-lg p-space-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all">
<div class="flex flex-col gap-space-md">
<div class="flex items-start justify-between gap-space-md">
<div class="flex items-center gap-space-sm">
<span class="px-space-sm py-1 rounded-lg bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm">Intermediate</span>
<span class="font-label-md text-label-md text-on-surface-variant">5-day challenge</span>
</div>
<div class="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[22px]">forum</span>
</div>
</div>
<div class="flex flex-col gap-space-xs">
<h3 class="font-title-md text-title-md text-on-surface">Reuse Your Context</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Avoid unnecessarily restarting conversations.</p>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center justify-between font-label-md text-label-md">
<span class="text-on-surface-variant">Progress</span>
<span class="progress-text text-on-surface font-semibold" data-current="0" data-total="5">0/5 days</span>
</div>
<div class="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
<div class="progress-bar h-full rounded-full bg-secondary transition-all duration-500" style="width: 0%"></div>
</div>
</div>
</div>
<div class="flex items-center justify-between gap-space-md pt-space-sm">
<div class="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[16px] text-secondary" style="font-variation-settings: 'FILL' 1;">workspace_premium</span>
<span>Context Keeper</span>
</div>
<button class="challenge-action-btn inline-flex items-center gap-1.5 px-space-md py-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-primary hover:text-on-primary font-label-lg text-label-lg transition-colors" type="button">
<span>Start Challenge</span>
</button>
</div>
</article>
<article class="challenge-card flex flex-col justify-between gap-space-lg p-space-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all">
<div class="flex flex-col gap-space-md">
<div class="flex items-start justify-between gap-space-md">
<div class="flex items-center gap-space-sm">
<span class="px-space-sm py-1 rounded-lg bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm">Intermediate</span>
<span class="font-label-md text-label-md text-on-surface-variant">7-day challenge</span>
</div>
<div class="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary">
<span class="material-symbols-outlined text-[22px]">timer</span>
</div>
</div>
<div class="flex flex-col gap-space-xs">
<h3 class="font-title-md text-title-md text-on-surface">AI-Free Focus Hour</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Complete a task independently when appropriate.</p>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center justify-between font-label-md text-label-md">
<span class="text-on-surface-variant">Progress</span>
<span class="progress-text text-on-surface font-semibold" data-current="4" data-total="7">4/7 days</span>
</div>
<div class="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
<div class="progress-bar h-full rounded-full bg-secondary transition-all duration-500" style="width: 57.14%"></div>
</div>
</div>
</div>
<div class="flex items-center justify-between gap-space-md pt-space-sm">
<div class="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[16px] text-secondary" style="font-variation-settings: 'FILL' 1;">workspace_premium</span>
<span>Focus Builder</span>
</div>
<button class="challenge-action-btn inline-flex items-center gap-1.5 px-space-md py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg transition-colors" type="button">
<span>Continue</span>
<span class="material-symbols-outlined text-[18px]">arrow_forward</span>
</button>
</div>
</article>
<article class="challenge-card flex flex-col justify-between gap-space-lg p-space-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all">
<div class="flex flex-col gap-space-md">
<div class="flex items-start justify-between gap-space-md">
<div class="flex items-center gap-space-sm">
<span class="px-space-sm py-1 rounded-lg bg-tertiary-fixed/60 text-on-tertiary-fixed font-label-sm text-label-sm">Advanced</span>
<span class="font-label-md text-label-md text-on-surface-variant">7-day challenge</span>
</div>
<div class="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[22px]">bolt</span>
</div>
</div>
<div class="flex flex-col gap-space-xs">
<h3 class="font-title-md text-title-md text-on-surface">Efficient Workflow Week</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Adopt a more efficient workflow.</p>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center justify-between font-label-md text-label-md">
<span class="text-on-surface-variant">Progress</span>
<span class="progress-text text-on-surface font-semibold" data-current="0" data-total="7">0/7 days</span>
</div>
<div class="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
<div class="progress-bar h-full rounded-full bg-secondary transition-all duration-500" style="width: 0%"></div>
</div>
</div>
</div>
<div class="flex items-center justify-between gap-space-md pt-space-sm">
<div class="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[16px] text-secondary" style="font-variation-settings: 'FILL' 1;">workspace_premium</span>
<span>Efficiency Explorer</span>
</div>
<button class="challenge-action-btn inline-flex items-center gap-1.5 px-space-md py-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-primary hover:text-on-primary font-label-lg text-label-lg transition-colors" type="button">
<span>Start Challenge</span>
</button>
</div>
</article>
</div>
</section>
<section class="flex items-center justify-between gap-space-md p-space-md rounded-xl bg-surface-container-low">
<div class="flex items-center gap-space-sm">
<span class="material-symbols-outlined text-secondary text-[20px]">spa</span>
<p class="font-body-sm text-body-sm text-on-surface-variant">Every small adjustment adds up. Progress is saved automatically as you build your routine.</p>
</div>
</section>
</div>
</div></main></div><nav class="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface/90 backdrop-blur-xl shadow-[0_-1px_8px_rgba(0,0,0,0.04)] z-50 flex items-center justify-around px-space-sm" data-active-classes="text-primary font-bold"><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="dashboard" href="#"><span class="material-symbols-outlined text-[20px]">dashboard</span><span class="font-label-sm text-label-sm">Dashboard</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="ai-agent" href="#"><span class="material-symbols-outlined text-[20px]">auto_awesome</span><span class="font-label-sm text-label-sm">AI Agent</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="insights" href="#"><span class="material-symbols-outlined text-[20px]">insights</span><span class="font-label-sm text-label-sm">Insights</span></a><a aria-current="page" class="flex flex-col items-center justify-center gap-0.5 text-primary font-bold" data-path="challenges" href="#"><span class="material-symbols-outlined text-[20px]">flag</span><span class="font-label-sm text-label-sm">Challenges</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="achievements" href="#"><span class="material-symbols-outlined text-[20px]">military_tech</span><span class="font-label-sm text-label-sm">Awards</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="wallet" href="#"><span class="material-symbols-outlined text-[20px]">account_balance_wallet</span><span class="font-label-sm text-label-sm">Wallet</span></a></nav>
`;

export default function Challenges() {
  const root = useRef(null);
  useEffect(() => {
    // Stitch's original page behavior scripts are not yet Reactified.
    // Markup is preserved here so we can wire interactions safely in the next step.
  }, []);
  return <div ref={root} dangerouslySetInnerHTML={{ __html: markup }} />;
}
