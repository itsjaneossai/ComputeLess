import React, { useEffect, useRef } from 'react';

const markup = `
<aside class="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-surface-container-low z-50 flex-col pt-space-lg pb-space-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] transition-all duration-300" id="sidebar"><div class="px-space-lg mb-space-xl flex items-center justify-between"><div class="flex items-center gap-space-sm"><img alt="ComputeLess Logo" class="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaNv1_Yc4y5D6L5z1ZiwuKxyJiFfN33_KQbZj4bj7Eym6oqCXOFEk5-8eFfE7gH2vP2DIJU0BzuY_uwX80G9OKsjZi55d6JjbKJuiUzqwLwJqzUYp3QOIwQQwC39P09-rR11cN4s7rknUN0qUy0sC4EMgTepCrAO6do6xNTqo0VRkgZz-JWOa1xP6580ZRGF33aRKfpkKfa9DYtpEp2neFo2gZH16cWqtr5mE7Fm-T"/><span class="font-title-md text-title-md text-primary tracking-tight">ComputeLess</span></div><button aria-label="Collapse sidebar" class="p-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" type="button"><span class="material-symbols-outlined text-[20px]">dock_to_right</span></button></div><nav class="flex-1 px-space-md space-y-space-xs" data-active-classes="bg-primary-container text-on-primary-container font-bold rounded-lg"><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="dashboard" href="#"><span class="material-symbols-outlined text-[20px]">dashboard</span><span>Dashboard</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="ai-agent" href="#"><span class="material-symbols-outlined text-[20px]">auto_awesome</span><span>AI Agent</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="insights" href="#"><span class="material-symbols-outlined text-[20px]">insights</span><span>Insights</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="challenges" href="#"><span class="material-symbols-outlined text-[20px]">flag</span><span>Challenges</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="achievements" href="#"><span class="material-symbols-outlined text-[20px]">military_tech</span><span>Achievements</span></a><a aria-current="page" class="flex items-center gap-space-sm px-space-md py-space-sm transition-colors bg-primary-container text-on-primary-container font-bold rounded-lg" data-path="wallet" href="#"><span class="material-symbols-outlined text-[20px]">account_balance_wallet</span><span>Wallet</span></a></nav><div class="px-space-lg pt-space-md"><p class="font-label-sm text-label-sm text-on-surface-variant">Think smarter. Compute less.</p></div></aside><div class="lg:pl-64"><header class="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40"><div class="h-full w-full px-margin flex items-center justify-between gap-gutter"><div class="flex items-center gap-space-md"><div class="flex lg:hidden items-center gap-space-sm"><img alt="ComputeLess Logo" class="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaNv1_Yc4y5D6L5z1ZiwuKxyJiFfN33_KQbZj4bj7Eym6oqCXOFEk5-8eFfE7gH2vP2DIJU0BzuY_uwX80G9OKsjZi55d6JjbKJuiUzqwLwJqzUYp3QOIwQQwC39P09-rR11cN4s7rknUN0qUy0sC4EMgTepCrAO6do6xNTqo0VRkgZz-JWOa1xP6580ZRGF33aRKfpkKfa9DYtpEp2neFo2gZH16cWqtr5mE7Fm-T"/><span class="font-title-md text-title-md text-primary">ComputeLess</span></div><div class="hidden sm:flex items-center gap-space-sm px-space-md py-space-xs rounded-lg bg-surface-container-low text-on-surface-variant w-64"><span class="material-symbols-outlined text-[18px]">search</span><span class="font-body-sm text-body-sm">Search compute metrics...</span></div></div><div class="flex items-center gap-space-md"><button aria-label="Notifications" class="relative p-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" type="button"><span class="material-symbols-outlined text-[22px]">notifications</span><span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary"></span></button><button class="flex items-center gap-space-sm px-space-sm py-space-xs rounded-lg hover:bg-surface-container-high text-on-surface transition-colors" type="button"><img alt="Profile" class="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqouy8W0otip0PMWC6RAjIOwIwyOR-i0J7wRvqQfYtiPmpoTaXfx4aewjGL0ZyNvSyIFa-MfARgE91MK2nXObWPMrXeKg_HiPzNHF6XXyCLWiuZP9iMYudlATL4-NBXatv0WUSqrWIxag8kSH0NrMZ2oTSgarHUSAUTN97VhjZHukAWD6hWTd6a0oSH12ER1mt-BFABYpNf6_hQSvSAWxvcU-OzhbEkNUXyfvNFflr"/><span class="hidden sm:inline font-label-lg text-label-lg text-on-surface">Alex</span><span class="material-symbols-outlined text-[18px] text-on-surface-variant">expand_more</span></button></div></div></header><main class="relative pt-16 pb-20 lg:pb-space-xl bg-surface min-h-screen"><div class="w-full px-margin py-space-lg"><div class="flex flex-col w-full gap-space-xl">
<!-- Header Section -->
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
<div class="flex flex-col gap-space-xs">
<div class="flex flex-wrap items-center gap-space-sm">
<h1 class="font-headline-lg text-headline-lg text-on-surface">Solana Wallet</h1>
<span class="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md">
<span class="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
          Solana Devnet
        </span>
<span class="inline-flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-md text-label-md">
<span class="material-symbols-outlined text-[14px]">science</span>
          Demo Data
        </span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant">On-chain verification for your ComputeLess efficiency milestones.</p>
</div>
</div>
<!-- Top Wallet Connection Card -->
<section class="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
<div class="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-secondary-container/20 via-transparent to-transparent pointer-events-none"></div>
<div class="relative flex flex-col md:flex-row md:items-center justify-between gap-space-lg">
<div class="flex items-start sm:items-center gap-space-md">
<div class="flex items-center justify-center w-12 h-12 rounded-xl bg-primary-container text-on-primary shrink-0">
<span class="material-symbols-outlined text-[24px]">account_balance_wallet</span>
</div>
<div class="flex flex-col gap-space-xs min-w-0">
<div class="flex flex-wrap items-center gap-space-sm">
<span class="inline-flex items-center gap-1.5 px-space-sm py-0.5 rounded-lg bg-secondary-container text-on-secondary-container font-label-md text-label-md" id="wallet-status-badge">
<span class="w-1.5 h-1.5 rounded-full bg-secondary" id="wallet-status-dot"></span>
<span id="wallet-status-text">Connected</span>
</span>
<div class="flex items-center gap-1.5 px-space-sm py-0.5 rounded-lg bg-surface-container-low text-on-surface" id="wallet-address-group">
<span class="font-label-lg text-label-lg tracking-tight">7xKX...9mPq</span>
<button aria-label="Copy wallet address" class="inline-flex items-center justify-center p-0.5 rounded text-on-surface-variant hover:text-primary transition-colors" id="copy-address-btn" type="button">
<span class="material-symbols-outlined text-[16px]" id="copy-icon">content_copy</span>
</button>
<span class="hidden font-label-sm text-label-sm text-secondary" id="copy-feedback">Copied</span>
</div>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5">
<span class="material-symbols-outlined text-[16px] text-on-surface-variant">info</span>
            Demo environment — no real funds or speculative trading.
          </p>
</div>
</div>
<div class="flex items-center gap-space-md shrink-0">
<button class="inline-flex items-center justify-center gap-space-sm px-space-lg py-2.5 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container-high font-label-lg text-label-lg transition-colors" id="toggle-wallet-btn" type="button">
<span class="material-symbols-outlined text-[18px]" id="toggle-wallet-icon">link_off</span>
<span id="toggle-wallet-label">Disconnect Wallet</span>
</button>
</div>
</div>
</section>
<!-- Two-Column Grid -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
<!-- Left Column: Achievement Verification & Transaction History -->
<div class="lg:col-span-8 flex flex-col gap-space-xl min-w-0">
<!-- Achievement Verification Section -->
<section class="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm flex flex-col gap-space-lg">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
<div>
<span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">On-Chain Proof</span>
<h2 class="font-headline-sm text-headline-sm text-on-surface mt-0.5">Achievement Verification</h2>
</div>
<span class="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-lg bg-surface-container-low text-on-surface-variant font-label-md text-label-md">
<span class="material-symbols-outlined text-[16px] text-secondary">verified</span>
            2 Verified Milestones
          </span>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<!-- Achievement 1: Thoughtful Prompter -->
<div class="group rounded-xl bg-surface-container-low p-space-md flex flex-col justify-between gap-space-md hover:bg-surface-container transition-colors">
<div class="flex items-start justify-between gap-space-sm">
<div class="flex items-center gap-space-sm">
<div class="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">psychology</span>
</div>
<div>
<h3 class="font-title-md text-title-md text-on-surface">Thoughtful Prompter</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant">Reduced redundant tokens by 28%</p>
</div>
</div>
<span class="inline-flex items-center px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">Verified</span>
</div>
<div class="flex items-center justify-between pt-space-xs">
<span class="font-label-sm text-label-sm text-on-surface-variant">Devnet Tx</span>
<a class="inline-flex items-center gap-1 font-label-md text-label-md text-primary hover:text-secondary transition-colors" href="https://explorer.solana.com/tx/5xK9...vR2m?cluster=devnet" rel="noopener noreferrer" target="_blank">
<span>5xK9...vR2m</span>
<span class="material-symbols-outlined text-[14px]">open_in_new</span>
</a>
</div>
</div>
<!-- Achievement 2: Context Keeper -->
<div class="group rounded-xl bg-surface-container-low p-space-md flex flex-col justify-between gap-space-md hover:bg-surface-container transition-colors">
<div class="flex items-start justify-between gap-space-sm">
<div class="flex items-center gap-space-sm">
<div class="w-10 h-10 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">eco</span>
</div>
<div>
<h3 class="font-title-md text-title-md text-on-surface">Context Keeper</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant">Maintained lean context windows</p>
</div>
</div>
<span class="inline-flex items-center px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">Verified</span>
</div>
<div class="flex items-center justify-between pt-space-xs">
<span class="font-label-sm text-label-sm text-on-surface-variant">Devnet Tx</span>
<a class="inline-flex items-center gap-1 font-label-md text-label-md text-primary hover:text-secondary transition-colors" href="https://explorer.solana.com/tx/3mP4...8qLp?cluster=devnet" rel="noopener noreferrer" target="_blank">
<span>3mP4...8qLp</span>
<span class="material-symbols-outlined text-[14px]">open_in_new</span>
</a>
</div>
</div>
</div>
</section>
<!-- Transaction History Table -->
<section class="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm flex flex-col gap-space-md">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
<div>
<span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Activity Log</span>
<h2 class="font-headline-sm text-headline-sm text-on-surface mt-0.5">Transaction History</h2>
</div>
<span class="inline-flex items-center gap-1 px-space-sm py-1 rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
            Demo Data • Solana Devnet
          </span>
</div>
<div class="overflow-x-auto">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-low text-on-surface-variant">
<th class="py-3 px-space-md font-label-md text-label-md rounded-l-lg">Date</th>
<th class="py-3 px-space-md font-label-md text-label-md">Action</th>
<th class="py-3 px-space-md font-label-md text-label-md">Status</th>
<th class="py-3 px-space-md font-label-md text-label-md rounded-r-lg text-right">Signature</th>
</tr>
</thead>
<tbody class="font-body-md text-body-md text-on-surface">
<tr class="hover:bg-surface-container-low/60 transition-colors">
<td class="py-3.5 px-space-md text-on-surface-variant whitespace-nowrap">Oct 24, 2024</td>
<td class="py-3.5 px-space-md font-label-lg text-label-lg">Verify: Thoughtful Prompter</td>
<td class="py-3.5 px-space-md">
<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
<span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    Confirmed
                  </span>
</td>
<td class="py-3.5 px-space-md text-right whitespace-nowrap">
<a class="inline-flex items-center gap-1 font-label-md text-label-md text-primary hover:text-secondary transition-colors" href="https://explorer.solana.com/tx/5xK9...vR2m?cluster=devnet" rel="noopener noreferrer" target="_blank">
                    5xK9...vR2m
                    <span class="material-symbols-outlined text-[14px]">open_in_new</span>
</a>
</td>
</tr>
<tr class="hover:bg-surface-container-low/60 transition-colors">
<td class="py-3.5 px-space-md text-on-surface-variant whitespace-nowrap">Oct 21, 2024</td>
<td class="py-3.5 px-space-md font-label-lg text-label-lg">Verify: Context Keeper</td>
<td class="py-3.5 px-space-md">
<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
<span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    Confirmed
                  </span>
</td>
<td class="py-3.5 px-space-md text-right whitespace-nowrap">
<a class="inline-flex items-center gap-1 font-label-md text-label-md text-primary hover:text-secondary transition-colors" href="https://explorer.solana.com/tx/3mP4...8qLp?cluster=devnet" rel="noopener noreferrer" target="_blank">
                    3mP4...8qLp
                    <span class="material-symbols-outlined text-[14px]">open_in_new</span>
</a>
</td>
</tr>
<tr class="hover:bg-surface-container-low/60 transition-colors">
<td class="py-3.5 px-space-md text-on-surface-variant whitespace-nowrap">Oct 18, 2024</td>
<td class="py-3.5 px-space-md font-label-lg text-label-lg">Devnet Wallet Linked</td>
<td class="py-3.5 px-space-md">
<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
<span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    Confirmed
                  </span>
</td>
<td class="py-3.5 px-space-md text-right whitespace-nowrap">
<a class="inline-flex items-center gap-1 font-label-md text-label-md text-primary hover:text-secondary transition-colors" href="https://explorer.solana.com/tx/9aT2...1wXz?cluster=devnet" rel="noopener noreferrer" target="_blank">
                    9aT2...1wXz
                    <span class="material-symbols-outlined text-[14px]">open_in_new</span>
</a>
</td>
</tr>
</tbody>
</table>
</div>
</section>
</div>
<!-- Right Column: Optional Community Contribution Card powered by Pollar -->
<div class="lg:col-span-4 flex flex-col gap-space-lg">
<section class="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm flex flex-col gap-space-lg">
<div class="flex items-center justify-between">
<span class="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
<span class="material-symbols-outlined text-[14px] text-secondary">volunteer_activism</span>
            Powered by Pollar
          </span>
<span class="font-label-sm text-label-sm text-on-surface-variant">Optional</span>
</div>
<div class="relative rounded-xl overflow-hidden bg-surface-container-low h-36 flex items-center justify-center">
<img class="w-full h-full object-cover" data-alt="Minimalist, calm editorial illustration of a lush green forest canopy meeting clean geometric data lines, symbolizing open-source climate and AI efficiency research, soft natural daylight, muted sage and deep forest green palette" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMSnRXdrkvkXmVJfl8hmkzHgyspvEtSlEuG6oOdXQg7b7K3NuT7lWpPpWwIAKJpkxQZLl2bXdjfL7d1P65LdnJoKox9jo_cu92HixXzr73lMP9KMZxoHMp0a_UfXRBU4Bisyq6WHX-2lJxy37HaVPARmT2-bBc0lbrEKW7j3DtjKQZHzrxpTxjPt4orCd9tML1M3Ah3VUuocZp7J_McGjgiBID7qykMyNMhEBEpgMh"/>
</div>
<div class="flex flex-col gap-space-sm">
<h2 class="font-headline-sm text-headline-sm text-on-surface">Support Climate &amp; AI Efficiency Research</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Optionally contribute to open-source sustainability initiatives using Pollar.</p>
</div>
<div class="hidden flex-col gap-space-sm rounded-xl bg-surface-container-low p-space-md" id="pollar-options">
<p class="font-label-md text-label-md text-on-surface">Demo Initiative Allocation</p>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">
<span>Green AI Benchmarks</span>
<span class="font-label-md text-label-md text-primary">Open Source</span>
</div>
<div class="flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">
<span>Carbon-Aware Scheduling</span>
<span class="font-label-md text-label-md text-primary">MIT License</span>
</div>
</div>
<p class="font-label-sm text-label-sm text-on-surface-variant pt-space-xs">No real funds are transferred in this demo environment.</p>
</div>
<button class="w-full inline-flex items-center justify-center gap-space-sm px-space-lg py-3 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg transition-colors" id="explore-pollar-btn" type="button">
<span>Explore Contribution Options</span>
<span class="material-symbols-outlined text-[18px]">arrow_forward</span>
</button>
</section>
</div>
</div>
</div>
</div></main></div><nav class="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface/90 backdrop-blur-xl shadow-[0_-1px_8px_rgba(0,0,0,0.04)] z-50 flex items-center justify-around px-space-sm" data-active-classes="text-primary font-bold"><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="dashboard" href="#"><span class="material-symbols-outlined text-[20px]">dashboard</span><span class="font-label-sm text-label-sm">Dashboard</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="ai-agent" href="#"><span class="material-symbols-outlined text-[20px]">auto_awesome</span><span class="font-label-sm text-label-sm">AI Agent</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="insights" href="#"><span class="material-symbols-outlined text-[20px]">insights</span><span class="font-label-sm text-label-sm">Insights</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="challenges" href="#"><span class="material-symbols-outlined text-[20px]">flag</span><span class="font-label-sm text-label-sm">Challenges</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="achievements" href="#"><span class="material-symbols-outlined text-[20px]">military_tech</span><span class="font-label-sm text-label-sm">Awards</span></a><a aria-current="page" class="flex flex-col items-center justify-center gap-0.5 text-primary font-bold" data-path="wallet" href="#"><span class="material-symbols-outlined text-[20px]">account_balance_wallet</span><span class="font-label-sm text-label-sm">Wallet</span></a></nav>
`;

export default function Wallet() {
  const root = useRef(null);
  useEffect(() => {
    // Stitch's original page behavior scripts are not yet Reactified.
    // Markup is preserved here so we can wire interactions safely in the next step.
  }, []);
  return <div ref={root} dangerouslySetInnerHTML={{ __html: markup }} />;
}
