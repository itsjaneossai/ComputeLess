import React, { useEffect, useRef } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

const markup = `
<aside class="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-surface-container-low z-50 flex-col pt-space-lg pb-space-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] transition-all duration-300" id="sidebar"><div class="px-space-lg mb-space-xl flex items-center justify-between"><div class="flex items-center gap-space-sm"><img alt="ComputeLess Logo" class="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaNv1_Yc4y5D6L5z1ZiwuKxyJiFfN33_KQbZj4bj7Eym6oqCXOFEk5-8eFfE7gH2vP2DIJU0BzuY_uwX80G9OKsjZi55d6JjbKJuiUzqwLwJqzUYp3QOIwQQwC39P09-rR11cN4s7rknUN0qUy0sC4EMgTepCrAO6do6xNTqo0VRkgZz-JWOa1xP6580ZRGF33aRKfpkKfa9DYtpEp2neFo2gZH16cWqtr5mE7Fm-T"/><span class="font-title-md text-title-md text-primary tracking-tight">ComputeLess</span></div><button aria-label="Collapse sidebar" class="p-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" type="button"><span class="material-symbols-outlined text-[20px]">dock_to_right</span></button></div><nav class="flex-1 px-space-md space-y-space-xs" data-active-classes="bg-primary-container text-on-primary-container font-bold rounded-lg"><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="dashboard" href="#"><span class="material-symbols-outlined text-[20px]">dashboard</span><span>Dashboard</span></a><a aria-current="page" class="flex items-center gap-space-sm px-space-md py-space-sm transition-colors bg-primary-container text-on-primary-container font-bold rounded-lg" data-path="ai-agent" href="#"><span class="material-symbols-outlined text-[20px]">auto_awesome</span><span>AI Agent</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="insights" href="#"><span class="material-symbols-outlined text-[20px]">insights</span><span>Insights</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="challenges" href="#"><span class="material-symbols-outlined text-[20px]">flag</span><span>Challenges</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="achievements" href="#"><span class="material-symbols-outlined text-[20px]">military_tech</span><span>Achievements</span></a><a class="flex items-center gap-space-sm px-space-md py-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" data-path="wallet" href="#"><span class="material-symbols-outlined text-[20px]">account_balance_wallet</span><span>Wallet</span></a></nav><div class="px-space-lg pt-space-md"><p class="font-label-sm text-label-sm text-on-surface-variant">Think smarter. Compute less.</p></div></aside><div class="lg:pl-64"><header class="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40"><div class="h-full w-full px-margin flex items-center justify-between gap-gutter"><div class="flex items-center gap-space-md"><div class="flex lg:hidden items-center gap-space-sm"><img alt="ComputeLess Logo" class="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaNv1_Yc4y5D6L5z1ZiwuKxyJiFfN33_KQbZj4bj7Eym6oqCXOFEk5-8eFfE7gH2vP2DIJU0BzuY_uwX80G9OKsjZi55d6JjbKJuiUzqwLwJqzUYp3QOIwQQwC39P09-rR11cN4s7rknUN0qUy0sC4EMgTepCrAO6do6xNTqo0VRkgZz-JWOa1xP6580ZRGF33aRKfpkKfa9DYtpEp2neFo2gZH16cWqtr5mE7Fm-T"/><span class="font-title-md text-title-md text-primary">ComputeLess</span></div><div class="hidden sm:flex items-center gap-space-sm px-space-md py-space-xs rounded-lg bg-surface-container-low text-on-surface-variant w-64"><span class="material-symbols-outlined text-[18px]">search</span><span class="font-body-sm text-body-sm">Search compute metrics...</span></div></div><div class="flex items-center gap-space-md"><button aria-label="Notifications" class="relative p-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors" type="button"><span class="material-symbols-outlined text-[22px]">notifications</span><span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary"></span></button><button class="flex items-center gap-space-sm px-space-sm py-space-xs rounded-lg hover:bg-surface-container-high text-on-surface transition-colors" type="button"><img alt="Profile" class="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqouy8W0otip0PMWC6RAjIOwIwyOR-i0J7wRvqQfYtiPmpoTaXfx4aewjGL0ZyNvSyIFa-MfARgE91MK2nXObWPMrXeKg_HiPzNHF6XXyCLWiuZP9iMYudlATL4-NBXatv0WUSqrWIxag8kSH0NrMZ2oTSgarHUSAUTN97VhjZHukAWD6hWTd6a0oSH12ER1mt-BFABYpNf6_hQSvSAWxvcU-OzhbEkNUXyfvNFflr"/><span class="hidden sm:inline font-label-lg text-label-lg text-on-surface">Alex</span><span class="material-symbols-outlined text-[18px] text-on-surface-variant">expand_more</span></button></div></div></header><main class="relative pt-16 pb-20 lg:pb-space-xl bg-surface min-h-screen"><div class="w-full px-margin py-space-lg"><div class="flex flex-col w-full max-w-[1280px] mx-auto gap-space-lg">
<!-- Top Header & State Preview Bar -->
<div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md pb-space-sm">
<div class="flex items-start gap-space-md">
<div class="relative flex items-center justify-center w-12 h-12 rounded-xl bg-primary-container text-on-primary-container shadow-sm shrink-0">
<span class="material-symbols-outlined text-[26px]" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>
<span class="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-secondary-fixed shadow-sm"></span>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center gap-space-sm">
<h1 class="font-headline-lg text-headline-lg text-on-surface">ComputeLess Agent</h1>
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container/40 text-on-secondary-container font-label-sm text-label-sm">
<span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            Ready
          </span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant">Your personal AI efficiency and sustainability companion.</p>
</div>
</div>
<!-- Subtle State Preview Toggle -->
<div aria-label="Chat view state" class="flex items-center gap-1 p-1 rounded-xl bg-surface-container-low shadow-sm self-start md:self-auto" role="tablist">
<button class="px-3 py-1.5 rounded-lg font-label-md text-label-md bg-surface-container-lowest text-on-surface shadow-sm transition-all" data-state-btn="conversation" type="button">
        Conversation
      </button>
<button class="px-3 py-1.5 rounded-lg font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-all" data-state-btn="loading" type="button">
        Loading
      </button>
<button class="px-3 py-1.5 rounded-lg font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-all" data-state-btn="empty" type="button">
        Empty
      </button>
</div>
</div>
<!-- Main Two-Column Grid -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
<!-- Left/Main: Chat Interface (8 cols) -->
<section class="lg:col-span-8 flex flex-col bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
<!-- Chat History Container -->
<div class="flex flex-col gap-space-lg p-space-lg min-h-[460px] max-h-[600px] overflow-y-auto" id="chat-scroll-area">
<!-- STATE 1: Active Conversation -->
<div class="flex flex-col gap-space-lg" id="state-conversation">
<!-- Date / Session Marker -->
<div class="flex items-center justify-center">
<span class="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
              Today • Session #42
            </span>
</div>
<!-- User Message (Alex) -->
<div class="flex items-end justify-end gap-space-sm">
<div class="max-w-[82%] bg-primary text-on-primary rounded-xl rounded-br-none px-space-md py-3 shadow-sm">
<p class="font-body-md text-body-md">
                I've noticed my team's API token usage jumped 28% this week. Can we trim repetitive prompts without slowing down our code reviews?
              </p>
</div>
</div>
<!-- Agent Response Card -->
<div class="flex items-start gap-space-sm">
<div class="w-8 h-8 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shrink-0 mt-1">
<span class="material-symbols-outlined text-[18px]" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>
</div>
<div class="flex-1 min-w-0 flex flex-col gap-space-md bg-surface-container-low rounded-xl rounded-tl-none p-space-lg">
<p class="font-body-md text-body-md text-on-surface">
                Yes—most of that spike comes from re-sending full repository context on every pull request comment. Here are three practical adjustments that keep review quality intact while cutting compute:
              </p>
<!-- Structured Efficiency Tips -->
<div class="grid grid-cols-1 sm:grid-cols-3 gap-space-sm">
<div class="bg-surface-container-lowest rounded-lg p-space-md shadow-sm flex flex-col gap-1.5">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm text-secondary uppercase tracking-wider">01 • Cache</span>
<span class="material-symbols-outlined text-[16px] text-secondary">bolt</span>
</div>
<p class="font-title-md text-title-md text-on-surface">Enable Prompt Caching</p>
<p class="font-body-sm text-body-sm text-on-surface-variant">Pin static system instructions and style guides so they aren't re-tokenized.</p>
</div>
<div class="bg-surface-container-lowest rounded-lg p-space-md shadow-sm flex flex-col gap-1.5">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm text-secondary uppercase tracking-wider">02 • Scope</span>
<span class="material-symbols-outlined text-[16px] text-secondary">filter_center_focus</span>
</div>
<p class="font-title-md text-title-md text-on-surface">Diff-Only Context</p>
<p class="font-body-sm text-body-sm text-on-surface-variant">Pass only changed hunks plus 15 surrounding lines instead of entire files.</p>
</div>
<div class="bg-surface-container-lowest rounded-lg p-space-md shadow-sm flex flex-col gap-1.5">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm text-secondary uppercase tracking-wider">03 • Route</span>
<span class="material-symbols-outlined text-[16px] text-secondary">alt_route</span>
</div>
<p class="font-title-md text-title-md text-on-surface">Tiered Model Routing</p>
<p class="font-body-sm text-body-sm text-on-surface-variant">Use lightweight models for lint/formatting checks; reserve heavy models for architecture.</p>
</div>
</div>
<!-- Estimated Impact Strip -->
<div class="flex flex-wrap items-center justify-between gap-space-sm bg-secondary-container/30 rounded-lg px-space-md py-2.5">
<div class="flex items-center gap-space-sm">
<span class="material-symbols-outlined text-[18px] text-on-secondary-container">eco</span>
<span class="font-label-lg text-label-lg text-on-secondary-container">Estimated savings: ~34% fewer tokens &amp; 1.8 kg CO₂e/week</span>
</div>
<button class="px-3 py-1 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:opacity-90 transition-opacity" type="button">
                  Apply to Workflow
                </button>
</div>
<!-- Source Links -->
<div class="flex flex-wrap items-center gap-space-sm pt-space-xs">
<span class="font-label-sm text-label-sm text-on-surface-variant">Sources:</span>
<a class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-container-lowest text-on-surface font-label-sm text-label-sm shadow-sm hover:bg-surface-container transition-colors" href="#">
<span>MIT Tech Review — AI Energy Efficiency</span>
<span class="material-symbols-outlined text-[14px] text-on-surface-variant">open_in_new</span>
</a>
<a class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-container-lowest text-on-surface font-label-sm text-label-sm shadow-sm hover:bg-surface-container transition-colors" href="#">
<span>Green Software Foundation</span>
<span class="material-symbols-outlined text-[14px] text-on-surface-variant">open_in_new</span>
</a>
</div>
</div>
</div>
<!-- Dynamic Messages Container -->
<div class="flex flex-col gap-space-lg" id="dynamic-messages"></div>
</div>
<!-- STATE 2: Loading State -->
<div class="hidden flex-col gap-space-lg" id="state-loading">
<div class="flex items-end justify-end gap-space-sm">
<div class="max-w-[82%] bg-primary text-on-primary rounded-xl rounded-br-none px-space-md py-3 shadow-sm">
<p class="font-body-md text-body-md">
                Analyze my AI usage habits from the past 7 days.
              </p>
</div>
</div>
<div class="flex items-start gap-space-sm">
<div class="w-8 h-8 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shrink-0 mt-1">
<span class="material-symbols-outlined text-[18px] animate-spin">progress_activity</span>
</div>
<div class="flex-1 bg-surface-container-low rounded-xl rounded-tl-none p-space-lg flex flex-col gap-space-sm">
<div class="flex items-center gap-space-sm">
<span class="font-label-lg text-label-lg text-on-surface">Analyzing token telemetry &amp; model routing...</span>
</div>
<div class="flex flex-col gap-2">
<div class="h-3 w-3/4 rounded-full bg-surface-container-high animate-pulse"></div>
<div class="h-3 w-1/2 rounded-full bg-surface-container-high animate-pulse"></div>
</div>
<div class="flex items-center gap-space-md pt-space-xs">
<span class="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-secondary">
<span class="w-1.5 h-1.5 rounded-full bg-secondary animate-ping"></span>
                  Step 2 of 4: Checking redundant context windows
                </span>
</div>
</div>
</div>
</div>
<!-- STATE 3: Empty State -->
<div class="hidden flex-col items-center justify-center text-center py-space-xl px-space-lg gap-space-md my-auto" id="state-empty">
<div class="w-16 h-16 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[32px]" style="font-variation-settings: 'FILL' 1;">eco</span>
</div>
<div class="max-w-md flex flex-col gap-space-xs">
<h2 class="font-headline-sm text-headline-sm text-on-surface">Start an efficiency check-in</h2>
<p class="font-body-md text-body-md text-on-surface-variant">
              Ask ComputeLess Agent to review your recent AI workflows, spot repetitive prompts, or research lower-energy model configurations.
            </p>
</div>
</div>
</div>
<!-- Suggested Prompts & Input Area -->
<div class="bg-surface-container-low p-space-md flex flex-col gap-space-sm">
<!-- Suggested Prompts Row -->
<div class="flex flex-wrap items-center gap-space-xs">
<button class="prompt-chip px-3 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md shadow-sm hover:bg-secondary-container/30 hover:text-on-secondary-container transition-colors text-left" type="button">
            Analyze my AI usage habits.
          </button>
<button class="prompt-chip px-3 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md shadow-sm hover:bg-secondary-container/30 hover:text-on-secondary-container transition-colors text-left" type="button">
            How can I avoid repetitive AI requests?
          </button>
<button class="prompt-chip px-3 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md shadow-sm hover:bg-secondary-container/30 hover:text-on-secondary-container transition-colors text-left" type="button">
            Help me create a more efficient workflow.
          </button>
<button class="prompt-chip px-3 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md shadow-sm hover:bg-secondary-container/30 hover:text-on-secondary-container transition-colors text-left" type="button">
            Research practical ways to reduce AI-related energy consumption.
          </button>
</div>
<!-- Input Field + Send Button -->

<!-- Research Action -->
<div class="flex items-center justify-between gap-2">
  <p class="text-sm text-on-surface-variant">
    Search the web to ground recommendations.
  </p>
  <button
    id="research-button"
    type="button"
    class="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary-container text-on-secondary-container font-label-md hover:opacity-90 transition-opacity"
  >
    <span class="material-symbols-outlined text-[18px]">travel_explore</span>
    Research
  </button>
</div>

<!-- Input Field + Send Button -->
<form class="flex items-center gap-space-sm bg-surface-container-lowest rounded-xl p-1.5 shadow-sm" id="chat-form">
  <input
    class="flex-1 bg-transparent px-space-md py-2 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none"
    id="chat-input"
    placeholder="Ask ComputeLess Agent..."
    type="text"
    autocomplete="off"
  />
  <button
    class="inline-flex items-center gap-1.5 px-space-md py-2 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:opacity-90 transition-opacity shrink-0"
    type="submit"
  >
    <span>Send</span>
    <span class="material-symbols-outlined text-[18px]">arrow_upward</span>
  </button>
</form>

</div>
</section>
<!-- Right Sidebar Panel (4 cols) -->
<aside class="lg:col-span-4 flex flex-col gap-space-lg">
<!-- Agent Capabilities Card -->
<div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div class="flex items-center justify-between">
<h2 class="font-title-md text-title-md text-on-surface">Agent Capabilities</h2>
<span class="material-symbols-outlined text-[20px] text-secondary">verified</span>
</div>
<ul class="flex flex-col gap-space-sm">
<li class="flex items-center gap-space-sm p-2 rounded-lg bg-surface-container-low">
<span class="material-symbols-outlined text-[18px] text-secondary">query_stats</span>
<span class="font-body-md text-body-md text-on-surface">Analyze usage patterns</span>
</li>
<li class="flex items-center gap-space-sm p-2 rounded-lg bg-surface-container-low">
<span class="material-symbols-outlined text-[18px] text-secondary">science</span>
<span class="font-body-md text-body-md text-on-surface">Research recommendations</span>
</li>
<li class="flex items-center gap-space-sm p-2 rounded-lg bg-surface-container-low">
<span class="material-symbols-outlined text-[18px] text-secondary">account_tree</span>
<span class="font-body-md text-body-md text-on-surface">Suggest efficient workflows</span>
</li>
<li class="flex items-center gap-space-sm p-2 rounded-lg bg-surface-container-low">
<span class="material-symbols-outlined text-[18px] text-secondary">flag</span>
<span class="font-body-md text-body-md text-on-surface">Recommend challenges</span>
</li>
<li class="flex items-center gap-space-sm p-2 rounded-lg bg-surface-container-low">
<span class="material-symbols-outlined text-[18px] text-secondary">eco</span>
<span class="font-body-md text-body-md text-on-surface">Explain sustainability estimates</span>
</li>
</ul>
</div>
<!-- Agent Action / Activity Timeline -->
<div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div class="flex items-center justify-between">
<h2 class="font-title-md text-title-md text-on-surface">Transparent Workflow</h2>
<span class="font-label-sm text-label-sm text-on-surface-variant">5-Step Loop</span>
</div>
<ol class="flex flex-col gap-space-sm">
<li class="flex items-start gap-space-sm">
<div class="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label-sm text-label-sm shrink-0 mt-0.5">1</div>
<div class="flex flex-col">
<span class="font-label-lg text-label-lg text-on-surface">Observe</span>
<span class="font-body-sm text-body-sm text-on-surface-variant">Reads anonymized token &amp; latency metrics.</span>
</div>
</li>
<li class="flex items-start gap-space-sm">
<div class="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label-sm text-label-sm shrink-0 mt-0.5">2</div>
<div class="flex flex-col">
<span class="font-label-lg text-label-lg text-on-surface">Analyze</span>
<span class="font-body-sm text-body-sm text-on-surface-variant">Detects repetitive prompts &amp; oversized context.</span>
</div>
</li>
<li class="flex items-start gap-space-sm">
<div class="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label-sm text-label-sm shrink-0 mt-0.5">3</div>
<div class="flex flex-col">
<span class="font-label-lg text-label-lg text-on-surface">Research</span>
<span class="font-body-sm text-body-sm text-on-surface-variant">Cross-checks verified green-compute benchmarks.</span>
</div>
</li>
<li class="flex items-start gap-space-sm">
<div class="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label-sm text-label-sm shrink-0 mt-0.5">4</div>
<div class="flex flex-col">
<span class="font-label-lg text-label-lg text-on-surface">Recommend</span>
<span class="font-body-sm text-body-sm text-on-surface-variant">Proposes actionable workflow &amp; routing tweaks.</span>
</div>
</li>
<li class="flex items-start gap-space-sm">
<div class="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-sm text-label-sm shrink-0 mt-0.5">5</div>
<div class="flex flex-col">
<span class="font-label-lg text-label-lg text-on-surface">User approval</span>
<span class="font-body-sm text-body-sm text-on-surface-variant">Nothing changes until you confirm.</span>
</div>
</li>
</ol>
</div>
<!-- Trust & Permission Note -->
<div class="bg-surface-container-low rounded-xl p-space-md flex items-start gap-space-sm">
<span class="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">shield_lock</span>
<p class="font-body-sm text-body-sm text-on-surface-variant">
          ComputeLess Agent never spends funds, accesses private data, or executes transactions without your explicit authorization.
        </p>
</div>
</aside>
</div>
</div>
</div></main></div><nav class="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface/90 backdrop-blur-xl shadow-[0_-1px_8px_rgba(0,0,0,0.04)] z-50 flex items-center justify-around px-space-sm" data-active-classes="text-primary font-bold"><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="dashboard" href="#"><span class="material-symbols-outlined text-[20px]">dashboard</span><span class="font-label-sm text-label-sm">Dashboard</span></a><a aria-current="page" class="flex flex-col items-center justify-center gap-0.5 text-primary font-bold" data-path="ai-agent" href="#"><span class="material-symbols-outlined text-[20px]">auto_awesome</span><span class="font-label-sm text-label-sm">AI Agent</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="insights" href="#"><span class="material-symbols-outlined text-[20px]">insights</span><span class="font-label-sm text-label-sm">Insights</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="challenges" href="#"><span class="material-symbols-outlined text-[20px]">flag</span><span class="font-label-sm text-label-sm">Challenges</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="achievements" href="#"><span class="material-symbols-outlined text-[20px]">military_tech</span><span class="font-label-sm text-label-sm">Awards</span></a><a class="flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-on-surface" data-path="wallet" href="#"><span class="material-symbols-outlined text-[20px]">account_balance_wallet</span><span class="font-label-sm text-label-sm">Wallet</span></a></nav>
`;


export default function AIAgent() {
  const root = useRef(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const form = element.querySelector("#chat-form");
    const input = element.querySelector("#chat-input");
    const messages = element.querySelector("#dynamic-messages");
    const scrollArea = element.querySelector("#chat-scroll-area");
    const researchButton = element.querySelector("#research-button");

    if (!form || !input || !messages) return;

    let history = [];
    let busy = false;

    function scrollToBottom() {
      if (scrollArea) {
        scrollArea.scrollTop = scrollArea.scrollHeight;
      }
    }

    function addMessage(role, text) {
      const wrapper = document.createElement("div");
      wrapper.className = "flex items-start gap-space-sm";

      if (role === "user") {
        wrapper.className = "flex items-end justify-end gap-space-sm";

        const bubble = document.createElement("div");
        bubble.className =
          "max-w-[82%] bg-primary text-on-primary rounded-xl rounded-br-none px-space-md py-3 shadow-sm";

        const paragraph = document.createElement("p");
        paragraph.className = "font-body-md text-body-md whitespace-pre-wrap";
        paragraph.textContent = text;

        bubble.appendChild(paragraph);
        wrapper.appendChild(bubble);
      } else {
        const avatar = document.createElement("div");
        avatar.className =
          "w-8 h-8 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shrink-0 mt-1";

        const icon = document.createElement("span");
        icon.className = "material-symbols-outlined text-[18px]";
        icon.textContent = "auto_awesome";
        avatar.appendChild(icon);

        const bubble = document.createElement("div");
        bubble.className =
          "flex-1 min-w-0 bg-surface-container-low rounded-xl rounded-tl-none p-space-lg";

        const paragraph = document.createElement("p");
        paragraph.className =
          "font-body-md text-body-md text-on-surface whitespace-pre-wrap";
        paragraph.textContent = text;

        bubble.appendChild(paragraph);
        wrapper.appendChild(avatar);
        wrapper.appendChild(bubble);
      }

      messages.appendChild(wrapper);
      scrollToBottom();
      return wrapper;
    }

    function addSources(container, sources) {
      if (!Array.isArray(sources) || sources.length === 0) return;

      const section = document.createElement("div");
      section.className = "flex flex-col gap-2 mt-3";

      const heading = document.createElement("p");
      heading.className = "font-label-sm text-on-surface-variant";
      heading.textContent = "Research sources";
      section.appendChild(heading);

      sources.forEach((source) => {
        const url = source.url || source.link;
        if (!url) return;

        const card = document.createElement("a");
        card.href = url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
        card.className =
          "flex flex-col gap-1 p-3 rounded-lg bg-surface-container-lowest shadow-sm hover:bg-surface-container transition-colors";

        const title = document.createElement("span");
        title.className = "font-label-md text-on-surface";
        title.textContent = source.title || url;

        card.appendChild(title);

        if (source.description || source.snippet) {
          const description = document.createElement("span");
          description.className =
            "font-body-sm text-on-surface-variant";
          description.textContent =
            source.description || source.snippet;
          card.appendChild(description);
        }

        const linkText = document.createElement("span");
        linkText.className = "text-xs text-secondary break-all";
        linkText.textContent = url;
        card.appendChild(linkText);

        section.appendChild(card);
      });

      container.appendChild(section);
      scrollToBottom();
    }

    function setBusy(value) {
      busy = value;
      form.querySelector('button[type="submit"]').disabled = value;

      if (researchButton) researchButton.disabled = value;

      form.querySelector('button[type="submit"]').classList.toggle(
        "opacity-50",
        value
      );

      if (researchButton) {
        researchButton.classList.toggle("opacity-50", value);
      }
    }

    async function sendChat(text) {
      if (!text || busy) return;

      addMessage("user", text);
      history.push({ role: "user", text });

      setBusy(true);

      const loading = addMessage("model", "Thinking...");

      try {
        const response = await fetch(`${API_BASE_URL}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            history: history.slice(0, -1),
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            typeof data.error === "string"
              ? data.error
              : data.error?.message || "The AI server returned an error."
          );
        }

        loading.remove();

        const reply =
          data.reply || "I couldn't generate a response. Please try again.";

        addMessage("model", reply);
        history.push({ role: "model", text: reply });

        if (data.sources) {
          const lastMessage = messages.lastElementChild;
          const bubble = lastMessage?.lastElementChild;
          if (bubble) addSources(bubble, data.sources);
        }
      } catch (error) {
        loading.remove();

        addMessage(
          "model",
          "I couldn't connect to the AI server. " + error.message
        );
      } finally {
        setBusy(false);
      }
    }

    async function research(query) {
      if (!query || busy) return;

      addMessage("user", "Research: " + query);
      setBusy(true);

      const loading = addMessage("model", "Researching the web...");

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/research`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ query }),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            typeof data.error === "string"
              ? data.error
              : data.error?.message || "Research failed."
          );
        }

        loading.remove();

        const results =
          data.results || data.sources || data.data || [];

        const summary =
          data.summary ||
          data.answer ||
          data.reply ||
          (results.length
            ? "I found research results related to your query. Review the sources below."
            : "Research completed, but no sources were returned.");

        const responseBubble = addMessage("model", summary);
        addSources(responseBubble.lastElementChild, results);
      } catch (error) {
        loading.remove();

        addMessage(
          "model",
          "Research couldn't be completed. " + error.message
        );
      } finally {
        setBusy(false);
      }
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const text = input.value.trim();
      if (!text || busy) return;

      input.value = "";
      sendChat(text);
    });

    if (researchButton) {
      researchButton.addEventListener("click", () => {
        const query = input.value.trim();

        if (!query) {
          input.focus();
          input.placeholder = "Enter a research question first...";
          return;
        }

        input.value = "";
        research(query);
      });
    }

    element.querySelectorAll(".prompt-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const text = chip.textContent.trim();
        input.value = text;
        sendChat(text);
        input.value = "";
      });
    });

    element.querySelectorAll("[data-state-btn]").forEach((button) => {
      button.addEventListener("click", () => {
        const state = button.dataset.stateBtn;

        element.querySelector("#state-conversation").classList.toggle(
          "hidden",
          state !== "conversation"
        );

        element.querySelector("#state-loading").classList.toggle(
          "hidden",
          state !== "loading"
        );

        element.querySelector("#state-empty").classList.toggle(
          "hidden",
          state !== "empty"
        );

        element.querySelectorAll("[data-state-btn]").forEach((btn) => {
          btn.classList.remove(
            "bg-surface-container-lowest",
            "text-on-surface",
            "shadow-sm"
          );

          btn.classList.add("text-on-surface-variant");
        });

        button.classList.add(
          "bg-surface-container-lowest",
          "text-on-surface",
          "shadow-sm"
        );

        button.classList.remove("text-on-surface-variant");
      });
    });

    return () => {
      form.removeEventListener("submit", () => { });
    };
  }, []);

  return <div ref={root} dangerouslySetInnerHTML={{ __html: markup }} />;
}
s