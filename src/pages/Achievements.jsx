import React, { useEffect, useRef } from 'react';

const markup = `
<aside class="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-surface-container-low z-50 flex-col pt-space-lg pb-space-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] transition-all duration-300" id="sidebar"><div class="px-space-lg mb-space-xl flex items-center justify-between"><div class="flex items-center gap-space-sm"><img alt="ComputeLess Logo" class="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaNv1_Yc4y5D6L5z1ZiwuKxyJiFfN33_KQbZj4bj7Eym6oqCXOFEk5-8eFfE7gH2vP2DIJU0BzuY_uwX80G9OKsjZi55d6JjbKJuiUzqwLwJqzUYp3QOIwQQwC39P09-rR11cN4s7rknUN0qUy0sC4EMgTepCrAO6do6xNTqo0VRkgZz-JWOa1xP6580ZRGF33aRKfpkKfa9DYtpEp2neFo2gZH16cWqtr5mE7Fm-T"/><span class="font-title-md text-title-md text-primary tracking-tight">ComputeLess</span></div><button aria-label="Collapse sidebar" class="p-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" type="button"><span class="material-symbols-outlined text-[20px]">dock_to_right</span></button></div><nav class="flex-1 px-space-md space-y-space-xs" data-active-classes="bg-primary-container text-on-primary-container font-bold rounded-lg"><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="dashboard" href="#"><span class="material-symbols-outlined text-[20px]">dashboard</span><span>Dashboard</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="ai-agent" href="#"><span class="material-symbols-outlined text-[20px]">auto_awesome</span><span>AI Agent</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="insights" href="#"><span class="material-symbols-outlined text-[20px]">insights</span><span>Insights</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="challenges" href="#"><span class="material-symbols-outlined text-[20px]">flag</span><span>Challenges</span></a><a aria-current="page" class="flex items-center gap-space-sm px-space-md py-space-sm transition-colors bg-primary-container text-on-primary-container font-bold rounded-lg" data-path="achievements" href="#"><span class="material-symbols-outlined text-[20px]">military_tech</span><span>Achievements</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="wallet" href="#"><span class="material-symbols-outlined text-[20px]">account_balance_wallet</span><span>Wallet</span></a></nav><div class="px-space-lg pt-space-md"><p class="font-label-sm text-label-sm text-on-surface-variant">Think smarter. Compute less.</p></div></aside><div class="lg:pl-64"><header class="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40"><div class="h-full w-full px-margin flex items-center justify-between gap-gutter"><div class="flex items-center gap-space-md"><div class="flex lg:hidden items-center gap-space-sm"><img alt="ComputeLess Logo" class="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaNv1_Yc4y5D6L5z1ZiwuKxyJiFfN33_KQbZj4bj7Eym6oqCXOFEk5-8eFfE7gH2vP2DIJU0BzuY_uwX80G9OKsjZi55d6JjbKJuiUzqwLwJqzUYp3QOIwQQwC39P09-rR11cN4s7rknUN0qUy0sC4EMgTepCrAO6do6xNTqo0VRkgZz-JWOa1xP6580ZRGF33aRKfpkKfa9DYtpEp2neFo2gZH16cWqtr5mE7Fm-T"/><span class="font-title-md text-title-md text-primary">ComputeLess</span></div><div class="hidden sm:flex items-center gap-space-sm px-space-md py-space-xs rounded-lg bg-surface-container-low text-on-surface-variant w-64"><span class="material-symbols-outlined text-[18px]">search</span><span class="font-body-sm text-body-sm">Search compute metrics...</span></div></div><div class="flex items-center gap-space-md"><button aria-label="Notifications" class="relative p-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" type="button"><span class="material-symbols-outlined text-[22px]">notifications</span><span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary"></span></button><button class="flex items-center gap-space-sm px-space-sm py-space-xs rounded-lg hover:bg-surface-container-high text-on-surface transition-colors" type="button"><img alt="Profile" class="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqouy8W0otip0PMWC6RAjIOwIwyOR-i0J7wRvqQfYtiPmpoTaXfx4aewjGL0ZyNvSyIFa-MfARgE91MK2nXObWPMrXeKg_HiPzNHF6XXyCLWiuZP9iMYudlATL4-NBXatv0WUSqrWIxag8kSH0NrMZ2oTSgarHUSAUTN97VhjZHukAWD6hWTd6a0oSH12ER1mt-BFABYpNf6_hQSvSAWxvcU-OzhbEkNUXyfvNFflr"/><span class="hidden sm:inline font-label-lg text-label-lg text-on-surface">Alex</span><span class="material-symbols-outlined text-[18px] text-on-surface-variant">expand_more</span></button></div></div></header><main class="relative pt-16 pb-20 lg:pb-space-xl bg-surface min-h-screen"><div class="w-full px-margin py-space-lg"><div class="flex flex-col w-full">
<div class="max-w-7xl w-full mx-auto flex flex-col gap-space-xl">
<section class="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
<div class="flex flex-col gap-space-xs">
<div class="flex items-center gap-space-sm">
<span class="font-label-sm text-label-sm uppercase tracking-widest text-secondary">Sustainability Milestones</span>
<span class="text-outline-variant">•</span>
<span class="font-label-sm text-label-sm text-on-surface-variant">Cycle Q2</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-on-surface">Achievements</h1>
<p class="font-body-md text-body-md text-on-surface-variant max-w-xl">
          Track your compute-reduction milestones. Earned badges are either locally simulated or cryptographically verified on Solana Devnet.
        </p>
</div>
<div class="flex flex-wrap items-center gap-space-md bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
<div class="flex items-center gap-space-sm pr-space-md">
<div class="relative w-12 h-12 flex items-center justify-center">
<svg class="w-12 h-12 -rotate-90 text-surface-container-high" viewbox="0 0 48 48">
<circle cx="24" cy="24" fill="none" r="20" stroke="currentColor" stroke-width="4"></circle>
<circle class="text-secondary" cx="24" cy="24" fill="none" r="20" stroke="currentColor" stroke-dasharray="125.6" stroke-dashoffset="41.8" stroke-linecap="round" stroke-width="4"></circle>
</svg>
<span class="absolute font-label-md text-label-md text-on-surface">4/6</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase">Unlocked</span>
<span class="font-title-md text-title-md text-on-surface">67% Complete</span>
</div>
</div>
<div class="flex items-center gap-space-sm bg-secondary-container/40 px-space-md py-space-sm rounded-lg">
<span class="material-symbols-outlined text-[18px] text-secondary" style="font-variation-settings: 'FILL' 1;">verified</span>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-on-secondary-container">On-Chain</span>
<span class="font-label-lg text-label-lg text-on-surface">2 Verified</span>
</div>
</div>
<div class="flex items-center gap-space-sm bg-surface-container-low px-space-md py-space-sm rounded-lg">
<span class="material-symbols-outlined text-[18px] text-on-surface-variant">science</span>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-on-surface-variant">Simulated</span>
<span class="font-label-lg text-label-lg text-on-surface">2 Earned</span>
</div>
</div>
</div>
</section>
<section class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
<div aria-label="Achievement categories" class="flex flex-wrap items-center gap-space-xs bg-surface-container-low p-space-xs rounded-xl w-fit" id="filter-tabs" role="tablist">
<button class="filter-tab px-space-md py-space-sm rounded-lg font-label-lg text-label-lg bg-primary text-on-primary shadow-sm transition-all" data-filter="all" type="button">All</button>
<button class="filter-tab px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all" data-filter="efficiency" type="button">Efficiency</button>
<button class="filter-tab px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all" data-filter="consistency" type="button">Consistency</button>
<button class="filter-tab px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all" data-filter="research" type="button">Research</button>
<button class="filter-tab px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all" data-filter="community" type="button">Community</button>
</div>
<div class="flex items-center gap-space-md font-label-md text-label-md text-on-surface-variant">
<span class="flex items-center gap-1.5">
<span class="w-2.5 h-2.5 rounded-full bg-secondary"></span>
<span>On-Chain Verified (Solana)</span>
</span>
<span class="flex items-center gap-1.5">
<span class="w-2.5 h-2.5 rounded-full bg-outline"></span>
<span>Simulated Achievement</span>
</span>
</div>
</section>
<section class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter" id="achievements-grid">
<article class="achievement-card group cursor-pointer bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-space-lg" data-achievement-id="first-challenge" data-category="consistency">
<div class="flex flex-col gap-space-md">
<div class="flex items-start justify-between gap-space-sm">
<div class="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-[26px]" style="font-variation-settings: 'FILL' 1;">flag</span>
</div>
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[14px]">science</span>
<span>Simulated Achievement</span>
</span>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center gap-space-sm">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Consistency</span>
<span class="text-outline-variant">•</span>
<span class="font-label-sm text-label-sm text-secondary">Earned</span>
</div>
<h2 class="font-headline-sm text-headline-sm text-on-surface">First Challenge</h2>
<p class="font-body-sm text-body-sm text-on-surface-variant">
              Completed your inaugural compute-reduction challenge and logged baseline token efficiency.
            </p>
</div>
</div>
<div class="flex items-center justify-between pt-space-sm">
<span class="font-label-md text-label-md text-on-surface-variant">Earned May 12, 2025</span>
<span class="inline-flex items-center gap-1 font-label-md text-label-md text-primary group-hover:translate-x-0.5 transition-transform">
<span>Inspect</span>
<span class="material-symbols-outlined text-[16px]">arrow_forward</span>
</span>
</div>
</article>
<article class="achievement-card group cursor-pointer bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-space-lg relative overflow-hidden" data-achievement-id="thoughtful-prompter" data-category="efficiency">
<div class="absolute top-0 right-0 w-24 h-24 bg-secondary-container/20 rounded-bl-full -mr-6 -mt-6 pointer-events-none"></div>
<div class="flex flex-col gap-space-md relative">
<div class="flex items-start justify-between gap-space-sm">
<div class="w-12 h-12 rounded-xl bg-secondary-container/50 flex items-center justify-center text-on-secondary-container group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-[26px]" style="font-variation-settings: 'FILL' 1;">psychology</span>
</div>
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-secondary-container/40 text-on-secondary-container font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">verified</span>
<span>On-Chain Verified (Solana)</span>
</span>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center gap-space-sm">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Efficiency</span>
<span class="text-outline-variant">•</span>
<span class="font-label-sm text-label-sm text-secondary">Solana Devnet</span>
</div>
<h2 class="font-headline-sm text-headline-sm text-on-surface">Thoughtful Prompter</h2>
<p class="font-body-sm text-body-sm text-on-surface-variant">
              Reduced redundant prompt tokens by 35% across 50 consecutive inference sessions.
            </p>
</div>
</div>
<div class="flex items-center justify-between pt-space-sm relative">
<span class="font-label-md text-label-md text-on-surface-variant">Tx: 5xK9...m8Qp</span>
<span class="inline-flex items-center gap-1 font-label-md text-label-md text-secondary group-hover:translate-x-0.5 transition-transform">
<span>Verify Proof</span>
<span class="material-symbols-outlined text-[16px]">open_in_new</span>
</span>
</div>
</article>
<article class="achievement-card group cursor-pointer bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-space-lg relative overflow-hidden" data-achievement-id="context-keeper" data-category="efficiency">
<div class="absolute top-0 right-0 w-24 h-24 bg-secondary-container/20 rounded-bl-full -mr-6 -mt-6 pointer-events-none"></div>
<div class="flex flex-col gap-space-md relative">
<div class="flex items-start justify-between gap-space-sm">
<div class="w-12 h-12 rounded-xl bg-secondary-container/50 flex items-center justify-center text-on-secondary-container group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-[26px]" style="font-variation-settings: 'FILL' 1;">memory</span>
</div>
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-secondary-container/40 text-on-secondary-container font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">verified</span>
<span>On-Chain Verified (Solana)</span>
</span>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center gap-space-sm">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Efficiency</span>
<span class="text-outline-variant">•</span>
<span class="font-label-sm text-label-sm text-secondary">Solana Devnet</span>
</div>
<h2 class="font-headline-sm text-headline-sm text-on-surface">Context Keeper</h2>
<p class="font-body-sm text-body-sm text-on-surface-variant">
              Maintained optimal context-window pruning to avoid unnecessary KV-cache recomputation.
            </p>
</div>
</div>
<div class="flex items-center justify-between pt-space-sm relative">
<span class="font-label-md text-label-md text-on-surface-variant">Tx: 9vR2...k4Lz</span>
<span class="inline-flex items-center gap-1 font-label-md text-label-md text-secondary group-hover:translate-x-0.5 transition-transform">
<span>Verify Proof</span>
<span class="material-symbols-outlined text-[16px]">open_in_new</span>
</span>
</div>
</article>
<article class="achievement-card group cursor-pointer bg-surface-container-low rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-space-lg opacity-85 hover:opacity-100" data-achievement-id="efficiency-explorer" data-category="research">
<div class="flex flex-col gap-space-md">
<div class="flex items-start justify-between gap-space-sm">
<div class="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-on-surface-variant">
<span class="material-symbols-outlined text-[26px]">explore</span>
</div>
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[14px]">lock</span>
<span>Locked</span>
</span>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center gap-space-sm">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Research</span>
<span class="text-outline-variant">•</span>
<span class="font-label-sm text-label-sm text-on-surface-variant">In Progress</span>
</div>
<h2 class="font-headline-sm text-headline-sm text-on-surface">Efficiency Explorer</h2>
<p class="font-body-sm text-body-sm text-on-surface-variant">
              Benchmark 5 lightweight quantized models against standard cloud endpoints.
            </p>
</div>
</div>
<div class="flex flex-col gap-space-xs pt-space-sm">
<div class="flex items-center justify-between font-label-sm text-label-sm">
<span class="text-on-surface-variant">Progress</span>
<span class="text-on-surface">60% (3/5 models)</span>
</div>
<div class="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
<div class="h-full bg-secondary rounded-full transition-all duration-500" style="width: 60%;"></div>
</div>
</div>
</article>
<article class="achievement-card group cursor-pointer bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-space-lg" data-achievement-id="seven-day-streak" data-category="consistency">
<div class="flex flex-col gap-space-md">
<div class="flex items-start justify-between gap-space-sm">
<div class="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
<span class="material-symbols-outlined text-[26px]" style="font-variation-settings: 'FILL' 1;">local_fire_department</span>
</div>
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[14px]">science</span>
<span>Simulated Achievement</span>
</span>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center gap-space-sm">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Consistency</span>
<span class="text-outline-variant">•</span>
<span class="font-label-sm text-label-sm text-secondary">Earned</span>
</div>
<h2 class="font-headline-sm text-headline-sm text-on-surface">Seven-Day Streak</h2>
<p class="font-body-sm text-body-sm text-on-surface-variant">
              Stayed below your daily compute carbon budget for 7 consecutive days.
            </p>
</div>
</div>
<div class="flex items-center justify-between pt-space-sm">
<span class="font-label-md text-label-md text-on-surface-variant">Earned May 19, 2025</span>
<span class="inline-flex items-center gap-1 font-label-md text-label-md text-primary group-hover:translate-x-0.5 transition-transform">
<span>Inspect</span>
<span class="material-symbols-outlined text-[16px]">arrow_forward</span>
</span>
</div>
</article>
<article class="achievement-card group cursor-pointer bg-surface-container-low rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-space-lg opacity-85 hover:opacity-100" data-achievement-id="community-contributor" data-category="community">
<div class="flex flex-col gap-space-md">
<div class="flex items-start justify-between gap-space-sm">
<div class="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-on-surface-variant">
<span class="material-symbols-outlined text-[26px]">groups</span>
</div>
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[14px]">lock</span>
<span>Locked</span>
</span>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center gap-space-sm">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Community</span>
<span class="text-outline-variant">•</span>
<span class="font-label-sm text-label-sm text-on-surface-variant">Not Started</span>
</div>
<h2 class="font-headline-sm text-headline-sm text-on-surface">Community Contributor</h2>
<p class="font-body-sm text-body-sm text-on-surface-variant">
              Share a verified prompt-compression template with the ComputeLess open registry.
            </p>
</div>
</div>
<div class="flex items-center justify-between pt-space-sm">
<span class="font-label-md text-label-md text-on-surface-variant">0/1 templates shared</span>
<span class="inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant group-hover:text-on-surface transition-colors">
<span>View Criteria</span>
<span class="material-symbols-outlined text-[16px]">arrow_forward</span>
</span>
</div>
</article>
</section>
</div>
<div aria-labelledby="modal-title" aria-modal="true" class="hidden fixed inset-0 z-50 flex items-center justify-center p-space-md bg-on-surface/40 backdrop-blur-sm" id="achievement-modal" role="dialog">
<div class="bg-surface-container-lowest rounded-xl shadow-xl max-w-lg w-full p-space-xl flex flex-col gap-space-lg relative">
<button aria-label="Close preview" class="absolute top-space-md right-space-md p-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors" id="close-modal" type="button">
<span class="material-symbols-outlined text-[20px]">close</span>
</button>
<div class="flex items-start gap-space-md">
<div class="w-14 h-14 rounded-xl flex items-center justify-center shrink-0" id="modal-icon-wrap">
<span class="material-symbols-outlined text-[28px]" id="modal-icon"></span>
</div>
<div class="flex flex-col gap-space-xs pr-space-lg">
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-label-sm text-label-sm w-fit" id="modal-badge"></span>
<h3 class="font-headline-md text-headline-md text-on-surface" id="modal-title"></h3>
</div>
</div>
<p class="font-body-md text-body-md text-on-surface-variant" id="modal-description"></p>
<div class="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-sm" id="modal-meta"></div>
<div class="flex items-center justify-end gap-space-sm">
<button class="px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container transition-colors" id="modal-secondary-btn" type="button">Close</button>
<a class="hidden inline-flex items-center gap-1.5 px-space-md py-space-sm rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors" href="#" id="modal-explorer-link" rel="noopener noreferrer" target="_blank">
<span>View on Solana Explorer</span>
<span class="material-symbols-outlined text-[16px]">open_in_new</span>
</a>
</div>
</div>
</div>
</div>
</div></main></div><nav class="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface/90 backdrop-blur-xl shadow-[0_-1px_8px_rgba(0,0,0,0.04)] z-50 flex items-center justify-around px-space-sm" data-active-classes="text-primary font-bold"><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="dashboard" href="#"><span class="material-symbols-outlined text-[20px]">dashboard</span><span class="font-label-sm text-label-sm">Dashboard</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="ai-agent" href="#"><span class="material-symbols-outlined text-[20px]">auto_awesome</span><span class="font-label-sm text-label-sm">AI Agent</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="insights" href="#"><span class="material-symbols-outlined text-[20px]">insights</span><span class="font-label-sm text-label-sm">Insights</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="challenges" href="#"><span class="material-symbols-outlined text-[20px]">flag</span><span class="font-label-sm text-label-sm">Challenges</span></a><a aria-current="page" class="flex flex-col items-center justify-center gap-0.5 text-primary font-bold" data-path="achievements" href="#"><span class="material-symbols-outlined text-[20px]">military_tech</span><span class="font-label-sm text-label-sm">Awards</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="wallet" href="#"><span class="material-symbols-outlined text-[20px]">account_balance_wallet</span><span class="font-label-sm text-label-sm">Wallet</span></a></nav>
`;

export default function Achievements() {
  const root = useRef(null);
  useEffect(() => {
    // Stitch's original page behavior scripts are not yet Reactified.
    // Markup is preserved here so we can wire interactions safely in the next step.
  }, []);
  return <div ref={root} dangerouslySetInnerHTML={{ __html: markup }} />;
}
