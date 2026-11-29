import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SolanaWalletCard from "./components/SolanaWalletCard.jsx";
import { WalletButton } from "@pollar/react";
import { loadCloudState, saveCloudState } from "./lib/stateSync";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

function usePersistentState(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function syncFromCloud() {
      try {
        const cloudState = await loadCloudState(key);

        if (!cancelled && cloudState !== null) {
          setState(cloudState);
          localStorage.setItem(key, JSON.stringify(cloudState));
        }
      } catch (error) {
        console.warn(`Cloud loading failed for ${key}:`, error);
      } finally {
        if (!cancelled) setLoaded(true);
      }
    }

    syncFromCloud();

    return () => {
      cancelled = true;
    };
  }, [key]);

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));

    if (loaded) {
      saveCloudState(key, state).catch((error) => {
        console.warn(`Cloud saving failed for ${key}:`, error);
      });
    }
  }, [key, state, loaded]);

  return [state, setState];
}

const LOGO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAaNv1_Yc4y5D6L5z1ZiwuKxyJiFfN33_KQbZj4bj7Eym6oqCXOFEk5-8eFfE7gH2vP2DIJU0BzuY_uwX80G9OKsjZi55d6JjbKJuiUzqwLwJqzUYp3QOIwQQwC39P09-rR11cN4s7rknUN0qUy0sC4EMgTepCrAO6do6xNTqo0VRkgZz-JWOa1xP6580ZRGF33aRKfpkKfa9DYtpEp2neFo2gZH16cWqtr5mE7Fm-T";

const AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBqouy8W0otip0PMWC6RAjIOwIwyOR-i0J7wRvqQfYtiPmpoTaXfx4aewjGL0ZyNvSyIFa-MfARgE91MK2nXObWPMrXeKg_HiPzNHF6XXyCLWiuZP9iMYudlATL4-NBXatv0WUSqrWIxag8kSH0NrMZ2oTSgarHUSAUTN97VhjZHukAWD6hWTd6a0oSH12ER1mt-BFABYpNf6_hQSvSAWxvcU-OzhbEkNUXyfvNFflr";

const NAV = [
  { path: "dashboard", icon: "dashboard", label: "Dashboard", short: "Dashboard" },
  { path: "ai-agent", icon: "auto_awesome", label: "AI Agent", short: "AI Agent" },
  { path: "insights", icon: "insights", label: "Insights", short: "Insights" },
  { path: "challenges", icon: "flag", label: "Challenges", short: "Challenges" },
  { path: "achievements", icon: "military_tech", label: "Achievements", short: "Awards" },
  { path: "wallet", icon: "account_balance_wallet", label: "Wallet", short: "Wallet" },
];

const WEEK = [
  { day: "Mon", last: 70, lastN: 28, now: 55, nowN: 22 },
  { day: "Tue", last: 85, lastN: 34, now: 65, nowN: 26 },
  { day: "Wed", last: 60, lastN: 24, now: 50, nowN: 20 },
  { day: "Thu", last: 75, lastN: 30, now: 45, nowN: 18 },
  { day: "Fri", last: 55, lastN: 22, now: 48, nowN: 19 },
  { day: "Sat", last: 30, lastN: 12, now: 35, nowN: 14 },
  { day: "Sun", last: 25, lastN: 10, now: 22, nowN: 9 },
];

const ACTIVITY = [
  {
    icon: "flag",
    title: "Think Before You Prompt",
    sub: "Challenge completed",
    when: "Today",
    tone: "bg-secondary-fixed/40 text-on-secondary-fixed-variant",
  },
  {
    icon: "auto_awesome",
    title: "Context Reuse",
    sub: "Recommendation followed",
    when: "Yesterday",
    tone: "bg-primary-fixed/50 text-on-primary-fixed-variant",
  },
  {
    icon: "military_tech",
    title: "Thoughtful Prompter",
    sub: "Achievement earned",
    when: "3d ago",
    tone: "bg-tertiary-fixed/50 text-on-tertiary-fixed-variant",
  },
];

const card =
  "bg-surface-container-lowest rounded-xl p-space-lg shadow-sm";

function Icon({ name, size = 20, className = "" }) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{ fontSize: size }}
    >
      {name}
    </span>
  );
}

function Sidebar({ active, setActive }) {
  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-surface-container-low z-50 flex-col pt-space-lg pb-space-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="px-space-lg mb-space-xl flex items-center justify-between">
        <div className="flex items-center gap-space-sm">
          <img alt="ComputeLess Logo" className="h-8 w-auto object-contain" src={LOGO} />
          <span className="font-title-md text-title-md text-primary tracking-tight">
            ComputeLess
          </span>
        </div>
      </div>

      <nav className="flex-1 px-space-md space-y-space-xs">
        {NAV.map((n) => (
          <a
            key={n.path}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setActive(n.path);
            }}
            aria-current={active === n.path ? "page" : undefined}
            className={
              "flex items-center gap-space-sm px-space-md py-space-sm transition-colors " +
              (active === n.path
                ? "bg-secondary text-white font-bold rounded-lg"
                : "rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface")
            }
          >
            <Icon name={n.icon} />
            <span>{n.label}</span>
          </a>
        ))}
      </nav>

      <div className="px-space-lg pt-space-md">
        <p className="font-label-sm text-label-sm text-on-surface-variant">
          Think smarter. Compute less.
        </p>
      </div>
    </aside>
  );
}

function TopBar({ setActive }) {
  return (
    <header className="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40">
      <div className="h-full w-full px-margin flex items-center justify-between gap-gutter">
        <div className="flex items-center gap-space-md">
          <div className="flex lg:hidden items-center gap-space-sm">
            <img alt="ComputeLess Logo" className="h-8 w-auto object-contain" src={LOGO} />
            <span className="font-title-md text-title-md text-primary">
              ComputeLess
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-space-sm px-space-md py-space-xs rounded-lg bg-surface-container-low text-on-surface-variant w-64">
            <Icon name="search" size={18} />
            <span className="font-body-sm text-body-sm">
              Search compute metrics...
            </span>
          </div>
        </div>

        <div className="flex items-center gap-space-md">
          <button
            aria-label="Notifications"
            type="button"
            onClick={() => setActive("insights")}
            className="relative p-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
          >
            <Icon name="notifications" size={22} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary"></span>
          </button>

          <button
            type="button"
            className="flex items-center gap-space-sm px-space-sm py-space-xs rounded-lg hover:bg-surface-container-high text-on-surface transition-colors"
          >
            <img
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover"
              src={AVATAR}
            />
            <span className="hidden sm:inline font-label-lg text-label-lg text-on-surface">
              Alex
            </span>
            <Icon name="expand_more" size={18} className="text-on-surface-variant" />
          </button>
        </div>
      </div>
    </header>
  );
}

function MobileNav({ active, setActive }) {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface/90 backdrop-blur-xl shadow-[0_-1px_8px_rgba(0,0,0,0.04)] z-50 flex items-center justify-around px-space-sm">
      {NAV.map((n) => (
        <a
          key={n.path}
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setActive(n.path);
          }}
          className={
            "flex flex-col items-center justify-center gap-0.5 " +
            (active === n.path
              ? "text-primary font-bold"
              : "text-on-surface-variant hover:text-on-surface")
          }
        >
          <Icon name={n.icon} />
          <span className="font-label-sm text-label-sm">{n.short}</span>
        </a>
      ))}
    </nav>
  );
}

/* ---------------- DASHBOARD ---------------- */

function MetricCards({ completed }) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter mb-space-xl">
      <div className={`${card} flex flex-col justify-between gap-space-md hover:shadow-md transition-shadow`}>
        <div className="flex items-center justify-between">
          <span className="font-label-md text-label-md text-on-surface-variant">
            AI interactions
          </span>
          <Icon name="chat_bubble_outline" className="text-on-surface-variant" />
        </div>

        <div className="flex items-baseline gap-space-sm">
          <span className="font-display-lg text-display-lg text-on-surface">128</span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            this week
          </span>
        </div>

        <div className="flex items-center">
          <span className="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-secondary-fixed/40 text-on-secondary-fixed-variant font-label-sm text-label-sm">
            <Icon name="trending_down" size={14} />
            <span>-14% vs last week</span>
          </span>
        </div>
      </div>

      <div className={`${card} flex flex-col justify-between gap-space-md hover:shadow-md transition-shadow`}>
        <div className="flex items-center justify-between">
          <span className="font-label-md text-label-md text-on-surface-variant">
            Efficiency score
          </span>
          <Icon name="eco" className="text-secondary" />
        </div>

        <div className="flex items-center justify-between gap-space-md">
          <div className="flex items-baseline gap-space-xs">
            <span className="font-display-lg text-display-lg text-on-surface">82</span>
            <span className="font-title-md text-title-md text-on-surface-variant">
              /100
            </span>
          </div>

          <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
            <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
              <circle
                className="text-surface-container-high"
                cx="28"
                cy="28"
                fill="none"
                r="22"
                stroke="currentColor"
                strokeWidth="5"
              />
              <circle
                className="text-secondary transition-all duration-700"
                cx="28"
                cy="28"
                fill="none"
                r="22"
                stroke="currentColor"
                strokeDasharray="138.23"
                strokeDashoffset="24.88"
                strokeLinecap="round"
                strokeWidth="5"
              />
            </svg>
            <span className="absolute font-label-sm text-label-sm text-on-surface">
              82%
            </span>
          </div>
        </div>

        <span className="font-body-sm text-body-sm text-on-surface-variant">
          Optimal prompt-to-output ratio
        </span>
      </div>

      <div className={`${card} flex flex-col justify-between gap-space-md hover:shadow-md transition-shadow`}>
        <div className="flex items-center justify-between">
          <span className="font-label-md text-label-md text-on-surface-variant">
            Challenges completed
          </span>
          <Icon name="flag" className="text-on-surface-variant" />
        </div>

        <div className="flex items-baseline gap-space-sm">
          <span className="font-display-lg text-display-lg text-on-surface">{completed.filter(Boolean).length}</span>
          <span className="font-title-md text-title-md text-on-surface-variant">
            of 7
          </span>
        </div>

        <div className="flex flex-col gap-space-xs">
          <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
            <div
              className="h-full bg-secondary rounded-full transition-all duration-500"
              style={{ width: `${(completed.filter(Boolean).length / 7) * 100}%` }}
            ></div>
          </div>
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            {7 - completed.filter(Boolean).length} remaining this week
          </span>
        </div>
      </div>

      <div className={`${card} flex flex-col justify-between gap-space-md hover:shadow-md transition-shadow`}>
        <div className="flex items-center justify-between">
          <span className="font-label-md text-label-md text-on-surface-variant">
            Sustainability estimate
          </span>
          <Icon name="bolt" className="text-on-surface-variant" />
        </div>

        <div className="flex items-baseline gap-space-xs">
          <span className="font-display-lg text-display-lg text-on-surface">
            ~1.4
          </span>
          <span className="font-title-md text-title-md text-on-surface-variant">
            kWh saved
          </span>
        </div>

        <div className="flex items-center">
          <span className="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
            <Icon name="info" size={14} />
            <span>Illustrative estimate</span>
          </span>
        </div>
      </div>
    </section>
  );
}

function WeeklyChart() {
  return (
    <div className={`lg:col-span-8 ${card} flex flex-col justify-between gap-space-lg`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
        <div>
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Weekly AI usage
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Daily interactions compared with previous week
          </p>
        </div>

        <div className="flex items-center gap-space-md">
          <div className="flex items-center gap-space-xs">
            <span className="w-3 h-3 rounded-sm bg-primary-container"></span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              This week
            </span>
          </div>

          <div className="flex items-center gap-space-xs">
            <span className="w-3 h-3 rounded-sm bg-surface-container-highest"></span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Last week
            </span>
          </div>
        </div>
      </div>

      <div className="relative w-full pt-space-md">
        <div className="grid grid-cols-7 gap-space-sm sm:gap-space-md items-end h-52 pt-space-md">
          {WEEK.map((d) => (
            <div
              key={d.day}
              className="group flex flex-col items-center gap-space-sm h-full justify-end"
            >
              <div className="w-full flex items-end justify-center gap-1 h-40">
                <div
                  className="w-3 sm:w-4 bg-surface-container-highest rounded-t-sm transition-all duration-300"
                  style={{ height: `${d.last}%` }}
                  title={`Last week: ${d.lastN}`}
                ></div>

                <div
                  className="w-3 sm:w-4 bg-primary-container group-hover:bg-secondary rounded-t-sm transition-all duration-300"
                  style={{ height: `${d.now}%` }}
                  title={`This week: ${d.nowN}`}
                ></div>
              </div>

              <span className="font-label-sm text-label-sm text-on-surface-variant">
                {d.day}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-space-sm bg-surface-container-low rounded-lg px-space-md py-space-sm">
        <span className="font-body-sm text-body-sm text-on-surface-variant">
          Peak efficiency day:{" "}
          <strong className="text-on-surface font-medium">Thursday</strong>
        </span>
        <span className="font-label-sm text-label-sm text-secondary">
          -14% total weekly volume
        </span>
      </div>
    </div>
  );
}

function AgentInsight({ setActive }) {
  return (
    <div className={`lg:col-span-4 relative ${card} flex flex-col justify-between gap-space-lg overflow-hidden`}>
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary"></div>

      <div className="flex flex-col gap-space-md pl-space-xs">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-tertiary-fixed/50 text-on-tertiary-fixed font-label-sm text-label-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container"></span>
            <span>Agent Insight</span>
          </span>
          <Icon name="auto_awesome" className="text-secondary" />
        </div>

        <h2 className="font-headline-sm text-headline-sm text-on-surface">
          Consolidate related prompts
        </h2>

        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
          You may be repeating similar AI requests. Consolidating related questions
          into one well-structured prompt could help you work more efficiently.
        </p>
      </div>

      <div className="flex flex-col gap-space-md pl-space-xs">
        <div className="bg-surface-container-low rounded-lg p-space-md flex items-center gap-space-sm">
          <Icon name="insights" className="text-secondary shrink-0" />
          <span className="font-label-md text-label-md text-on-surface">
            Est. ~18% fewer interactions (estimate)
          </span>
        </div>

        <button
          type="button"
          onClick={() => setActive("ai-agent")}
          className="w-full inline-flex items-center justify-center gap-space-sm px-space-md py-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container-high text-primary font-label-lg text-label-lg transition-colors cursor-pointer"
        >
          <span>Explore recommendation</span>
          <Icon name="arrow_forward" size={18} />
        </button>
      </div>
    </div>
  );
}

function BottomRow({ completed }) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
      <div className={`${card} flex flex-col justify-between gap-space-lg`}>
        <div className="flex items-start justify-between gap-space-md">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
              Weekly Goal
            </span>
            <h2 className="font-headline-sm text-headline-sm text-on-surface mt-space-xs">
              Reduce redundant prompts by 15%
            </h2>
          </div>
          <span className="inline-flex items-center px-space-sm py-space-xs rounded-lg bg-secondary-fixed/40 text-on-secondary-fixed-variant font-label-sm text-label-sm shrink-0">
            On track
          </span>
        </div>

        <div className="flex flex-col gap-space-sm">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-on-surface-variant">
              Compute Impact Meter
            </span>
            <span className="font-label-md text-label-md text-on-surface">
              {Math.round((completed.filter(Boolean).length / 7) * 100)}% complete
            </span>
          </div>

          <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden flex">
            <div className="h-full bg-secondary transition-all duration-500" style={{ width: `${(completed.filter(Boolean).length / 7) * 100}%` }}></div>
            <div className="h-full bg-tertiary-fixed-dim transition-all duration-500" style={{ width: "15%" }}></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-space-md">
          <div className="bg-surface-container-low rounded-lg p-space-md flex items-center justify-between">
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Completed actions
            </span>
            <span className="font-title-md text-title-md text-on-surface">{completed.filter(Boolean).length}</span>
          </div>

          <div className="bg-surface-container-low rounded-lg p-space-md flex items-center justify-between">
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Remaining actions
            </span>
            <span className="font-title-md text-title-md text-on-surface">{7 - completed.filter(Boolean).length}</span>
          </div>
        </div>
      </div>

      <div className={`${card} flex flex-col gap-space-md`}>
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Recent activity
          </h2>
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            Last 7 days
          </span>
        </div>

        <div className="flex flex-col gap-space-sm">
          {ACTIVITY.map((a) => (
            <div
              key={a.title}
              className="flex items-center justify-between gap-space-md p-space-sm rounded-lg hover:bg-surface-container-low transition-colors"
            >
              <div className="flex items-center gap-space-md min-w-0">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${a.tone}`}>
                  <Icon name={a.icon} />
                </div>

                <div className="flex flex-col min-w-0">
                  <span className="font-label-lg text-label-lg text-on-surface truncate">
                    {a.title}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {a.sub}
                  </span>
                </div>
              </div>

              <span className="font-label-sm text-label-sm text-on-surface-variant shrink-0">
                {a.when}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Dashboard({ setActive, completed }) {
  return (
    <>
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
        <div className="flex flex-col gap-space-xs">
          <div className="flex items-center gap-space-sm">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
              Daily Overview
            </span>
          </div>

          <h1 className="font-headline-lg text-headline-lg text-on-surface">
            Good morning, Alex.
          </h1>

          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Small changes to how you use AI can make a difference.
          </p>
        </div>

        <div className="flex items-center gap-space-sm shrink-0">
          <button
            type="button"
            onClick={() => setActive("ai-agent")}
            className="inline-flex items-center gap-space-sm px-space-lg py-space-sm rounded-lg bg-primary-container text-on-primary hover:bg-primary transition-colors shadow-sm font-label-lg text-label-lg cursor-pointer"
          >
            <Icon name="auto_awesome" />
            <span>Ask ComputeLess</span>
          </button>
        </div>
      </section>

      <MetricCards completed={completed} />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-space-xl">
        <WeeklyChart />
        <AgentInsight setActive={setActive} />
      </section>

      <BottomRow completed={completed} />
    </>
  );
}

/* ---------------- AI AGENT PAGE ---------------- */

function AIAgentPage() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [showTips, setShowTips] = useState(true);
  const [loading, setLoading] = useState(false);

  const suggestions = [
    "Help me write a better prompt",
    "How can I reduce repetitive AI requests?",
    "Help me summarize a long document",
    "Give me tips for using AI efficiently",
  ];

  async function sendMessage(text = prompt) {
    const trimmed = text.trim();

    if (!trimmed || loading) return;

    const updatedMessages = [
      ...messages,
      {
        role: "user",
        text: trimmed,
      },
    ];

    setMessages(updatedMessages);
    setPrompt("");
    setLoading(true);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 60000);

    try {
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmed,
          history: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", text: m.text })),
        }),
        signal: controller.signal,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `Server error (${response.status})`);
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply,
        },
      ]);
    } catch (error) {
      const errorMessage =
        error.name === "AbortError"
          ? "The AI request took too long (60 seconds). Please try a shorter prompt."
          : error.message === "Failed to fetch"
            ? "Cannot reach the AI server. Check your internet connection and the deployed backend URL."
            : error.message;

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `AI request failed: ${errorMessage}`,
        },
      ]);
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  }
  return (
    <div className="max-w-5xl mx-auto space-y-space-lg">
      <div>
        <div className="flex items-center gap-space-sm mb-space-xs">
          <Icon name="auto_awesome" className="text-secondary" size={28} />
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
            AI Assistant
          </span>
        </div>

        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          AI Agent
        </h1>

        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Get help making your AI interactions more purposeful and efficient.
        </p>
      </div>

      <div className={`${card} flex flex-col min-h-[450px]`}>
        <div className="flex items-center gap-space-md border-b border-outline-variant pb-space-md">
          <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container">
            <Icon name="auto_awesome" size={28} />
          </div>

          <div>
            <h2 className="font-title-md text-title-md text-on-surface">
              ComputeLess Assistant
            </h2>

            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Prompt optimization companion
            </p>
          </div>

          <div className="ml-auto flex items-center gap-1.5">
            <span
              className={`w-2 h-2 rounded-full ${loading ? "bg-tertiary" : "bg-secondary"
                }`}
            ></span>

            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {loading ? "Thinking..." : "AI connected"}
            </span>
          </div>
        </div>

        <div className="flex-1 py-space-lg space-y-space-md">
          {messages.length === 0 ? (
            <div className="max-w-xl">
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-space-sm">
                How can I help you today?
              </h3>

              <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">
                Ask about prompting, workflow optimization or reducing
                unnecessary AI interactions.
              </p>

              {showTips && (
                <div className="bg-secondary-fixed/30 rounded-xl p-space-md mb-space-lg">
                  <div className="flex items-center justify-between mb-space-sm">
                    <span className="font-label-lg text-label-lg text-on-surface">
                      <Icon name="lightbulb" className="text-secondary mr-2" />
                      Prompting tip
                    </span>

                    <button
                      onClick={() => setShowTips(false)}
                      className="text-on-surface-variant"
                      type="button"
                    >
                      <Icon name="close" size={18} />
                    </button>
                  </div>

                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Include your goal, background context and desired output in
                    one prompt. It often saves follow-up questions.
                  </p>
                </div>
              )}

              <div className="space-y-space-sm">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    disabled={loading}
                    className="block text-left w-full border border-outline-variant hover:bg-surface-container-low rounded-xl p-space-md font-body-md text-body-md text-on-surface transition-colors disabled:opacity-50"
                    type="button"
                  >
                    <Icon
                      name="arrow_outward"
                      size={16}
                      className="mr-2 text-primary"
                    />
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-space-lg">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"
                    }`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl p-space-md ${m.role === "user"
                      ? "bg-secondary text-white"
                      : "bg-surface-container-low text-on-surface"
                      }`}
                  >
                    <div className="text-sm leading-7 text-gray-700 dark:text-gray-200
  [&_h1]:text-xl [&_h1]:font-bold [&_h1]:mt-4 [&_h1]:mb-2
  [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:mt-4 [&_h2]:mb-2
  [&_h3]:font-semibold [&_h3]:mt-3 [&_h3]:mb-1
  [&_p]:mb-3
  [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-3
  [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-3
  [&_li]:mb-1
  [&_strong]:font-semibold
  [&_a]:text-blue-600 [&_a]:underline
  [&_blockquote]:border-l-4 [&_blockquote]:pl-3 [&_blockquote]:italic
  [&_code]:bg-gray-100 [&_code]:dark:bg-gray-800 [&_code]:px-1 [&_code]:rounded">

                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {m.text}
                      </ReactMarkdown>

                    </div>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-xl p-space-md bg-surface-container-low text-on-surface-variant">
                    <Icon name="auto_awesome" className="mr-2 text-secondary" />
                    ComputeLess is thinking...
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="border-t border-outline-variant pt-space-md">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex gap-space-sm"
          >
            <input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask ComputeLess something..."
              disabled={loading}
              className="flex-1 min-w-0 rounded-xl bg-surface-container-low px-space-md py-space-md text-on-surface outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={!prompt.trim() || loading}
              className="rounded-xl bg-secondary text-white px-space-lg py-space-md disabled:opacity-40 hover:opacity-90 transition-colors"
            >
              <Icon name="send" />
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

/* ---------------- INSIGHTS PAGE ---------------- */

function InsightsPage({ completed }) {
  const [period, setPeriod] = useState("This week");

  return (
    <div className="space-y-space-xl">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-space-md">
        <div>
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
            Analytics
          </span>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">
            Insights
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Understand your challenge progress and rewards.
          </p>
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="rounded-lg bg-surface-container-low text-on-surface px-space-md py-space-sm outline-none"
        >
          <option>This week</option>
          <option>This month</option>
          <option>This year</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter">
        {[
          {
            icon: "chat",
            label: "Total interactions",
            value: String(completed.filter(Boolean).length) + " / 7",
            sub: "Challenges completed",
          },
          {
            icon: "eco",
            label: "Efficiency score",
            value: String(completed.filter(Boolean).length * 50) + " pts",
            sub: "Challenge reward points",
          },
          {
            icon: "trending_down",
            label: "Usage change",
            value: String(Math.round(completed.filter(Boolean).length / 7 * 100)) + "%",
            sub: "Challenge completion rate",
          },
        ].map((m) => (
          <div key={m.label} className={`${card} space-y-space-md`}>
            <div className="flex items-center justify-between">
              <span className="font-label-md text-label-md text-on-surface-variant">
                {m.label}
              </span>
              <Icon name={m.icon} className="text-secondary" />
            </div>
            <h2 className="font-display-lg text-display-lg text-on-surface">
              {m.value}
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {m.sub}
            </p>
          </div>
        ))}
      </div>

      <div className={`${card} space-y-space-lg`}>
        <div>
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Usage trends
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {period} usage overview
          </p>
        </div>
        <WeeklyChart />
      </div>

      <div className={`${card} space-y-space-lg`}>
        <h2 className="font-headline-sm text-headline-sm text-on-surface">
          Efficiency breakdown
        </h2>

        {[
          { label: "Prompt clarity", value: 86 },
          { label: "Context reuse", value: 72 },
          { label: "Task planning", value: 90 },
          { label: "Follow-up efficiency", value: 68 },
        ].map((item) => (
          <div key={item.label} className="space-y-space-xs">
            <div className="flex justify-between">
              <span className="font-label-md text-label-md text-on-surface">
                {item.label}
              </span>
              <span className="font-label-md text-label-md text-on-surface-variant">
                {item.value}%
              </span>
            </div>
            <div className="h-2 bg-surface-container-high rounded-full overflow-hidden">
              <div
                className="h-full bg-secondary rounded-full"
                style={{ width: `${item.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className={`${card} flex gap-space-md items-start`}>
        <Icon name="lightbulb" size={28} className="text-secondary" />
        <div>
          <h3 className="font-title-md text-title-md text-on-surface">
            Your takeaway
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Try combining related questions into one prompt and reuse useful
            context to improve efficiency.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- CHALLENGES PAGE ---------------- */

function ChallengesPage({ completed, setCompleted }) {
  const [completed, setCompleted] = usePersistentState(
    "computeless_challenges",
    [true, true, true, true, false, false, false]
  );

  const challenges = [
    {
      title: "Think Before You Prompt",
      description: "Plan your question before sending it to AI.",
      reward: 50,
      icon: "psychology",
    },
    {
      title: "Context Reuse",
      description: "Reuse relevant context instead of repeating yourself.",
      reward: 50,
      icon: "content_copy",
    },
    {
      title: "One Prompt, One Goal",
      description: "Create one clear prompt with a defined goal.",
      reward: 50,
      icon: "target",
    },
    {
      title: "Reduce Follow-ups",
      description: "Anticipate the details needed in your first prompt.",
      reward: 50,
      icon: "trending_down",
    },
    {
      title: "Be Specific",
      description: "Include useful details and constraints.",
      reward: 50,
      icon: "edit_note",
    },
    {
      title: "Reuse Your Work",
      description: "Use a previous result instead of starting from scratch.",
      reward: 50,
      icon: "history",
    },
    {
      title: "Reflect and Improve",
      description: "Review your prompting habits and make an improvement.",
      reward: 50,
      icon: "auto_awesome",
    },
  ];

  const count = completed.filter(Boolean).length;

  function toggleChallenge(index) {
    setCompleted((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  }

  return (
    <div className="space-y-space-xl">
      <div>
        <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
          Weekly missions
        </span>

        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          Challenges
        </h1>

        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Build smarter AI habits one challenge at a time.
        </p>
      </div>

      <div className={`${card} space-y-space-md`}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Weekly progress
            </h2>

            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {count} of 7 challenges completed
            </p>
          </div>

          <Icon name="flag" size={32} className="text-primary" />
        </div>

        <div className="h-3 rounded-full bg-surface-container-high overflow-hidden">
          <div
            className="h-full bg-secondary transition-all duration-500"
            style={{ width: `${(count / 7) * 100}%` }}
          ></div>
        </div>

        <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant">
          <span>{count} completed</span>
          <span>{7 - count} remaining</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {challenges.map((c, i) => (
          <div
            key={c.title}
            className={`${card} flex flex-col gap-space-md ${completed[i] ? "border border-secondary" : ""
              }`}
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-primary-container flex items-center justify-center text-on-primary-container">
                <Icon name={c.icon} size={26} />
              </div>

              <span className="font-label-md text-label-md text-secondary">
                {c.reward} points
              </span>
            </div>

            <div>
              <h3 className="font-title-md text-title-md text-on-surface">
                {c.title}
              </h3>

              <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
                {c.description}
              </p>
            </div>

            <button
              onClick={() => toggleChallenge(i)}
              type="button"
              className={`mt-auto w-full rounded-lg px-space-md py-space-sm font-label-lg text-label-lg transition-colors ${completed[i]
                ? "bg-secondary-fixed/40 text-on-secondary-fixed-variant"
                : "bg-primary-container text-on-primary-container hover:bg-primary"
                }`}
            >
              {completed[i] ? (
                <>
                  <Icon name="check_circle" className="mr-2" />
                  Completed — Undo
                </>
              ) : (
                <>
                  <Icon name="flag" className="mr-2" />
                  Mark as completed
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- ACHIEVEMENTS PAGE ---------------- */

function AchievementsPage({ completed }) {
  const achievements = [
    {
      icon: "rocket_launch",
      title: "First Steps",
      description: "Start your AI efficiency journey.",
      earned: completed.filter(Boolean).length >= 1,
    },
    {
      icon: "psychology",
      title: "Thoughtful Prompter",
      description: "Use thoughtful prompting techniques.",
      earned: completed.filter(Boolean).length >= 2,
    },
    {
      icon: "eco",
      title: "Eco Minded",
      description: "Make progress toward more efficient AI usage.",
      earned: completed.filter(Boolean).length >= 3,
    },
    {
      icon: "flag",
      title: "Challenge Champion",
      description: "Complete four challenges.",
      earned: completed.filter(Boolean).length >= 4,
    },
    {
      icon: "repeat",
      title: "Context Keeper",
      description: "Reuse context across multiple tasks.",
      earned: completed.filter(Boolean).length >= 5,
    },
    {
      icon: "military_tech",
      title: "Efficiency Master",
      description: "Reach an efficiency score of 95.",
      earned: completed.filter(Boolean).length >= 7,
    },
    {
      icon: "workspace_premium",
      title: "Consistency",
      description: "Stay consistent with your weekly goals.",
      earned: completed.filter(Boolean).length >= 6,
    },
    {
      icon: "stars",
      title: "AI Explorer",
      description: "Explore a variety of AI workflows.",
      earned: completed.filter(Boolean).length >= 7,
    },
  ];

  const earned = achievements.filter((a) => a.earned).length;

  return (
    <div className="space-y-space-xl">
      <div>
        <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
          Milestones
        </span>
        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          Achievements
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Celebrate your progress toward smarter AI usage.
        </p>
      </div>

      <div className={`${card} flex flex-col sm:flex-row sm:items-center gap-space-lg`}>
        <div className="w-20 h-20 rounded-2xl bg-tertiary-fixed/50 flex items-center justify-center text-on-tertiary-fixed shrink-0">
          <Icon name="military_tech" size={42} />
        </div>

        <div className="flex-1">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Your collection
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            You've earned {earned} of {achievements.length} achievements.
          </p>
        </div>

        <div className="text-center">
          <span className="font-display-lg text-display-lg text-primary">
            {earned}/{achievements.length}
          </span>
          <p className="font-label-sm text-label-sm text-on-surface-variant">
            Earned
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter">
        {achievements.map((a) => (
          <div
            key={a.title}
            className={`${card} flex flex-col gap-space-md ${a.earned ? "" : "opacity-60"
              }`}
          >
            <div className="flex items-start justify-between">
              <div
                className={`w-16 h-16 rounded-xl flex items-center justify-center ${a.earned
                  ? "bg-tertiary-fixed/50 text-on-tertiary-fixed"
                  : "bg-surface-container-high text-on-surface-variant"
                  }`}
              >
                <Icon name={a.icon} size={32} />
              </div>

              <Icon
                name={a.earned ? "check_circle" : "lock"}
                className={a.earned ? "text-secondary" : "text-on-surface-variant"}
              />
            </div>

            <div>
              <h3 className="font-title-md text-title-md text-on-surface">
                {a.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
                {a.description}
              </p>
            </div>

            <span
              className={`font-label-md text-label-md ${a.earned ? "text-secondary" : "text-on-surface-variant"
                }`}
            >
              {a.earned ? "Achievement unlocked" : "Not yet unlocked"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- WALLET PAGE ---------------- */

function WalletPage() {
  const [tab, setTab] = useState("overview");

  const [completed] = usePersistentState(
    "computeless_challenges",
    [true, true, true, true, false, false, false]
  );

  const challenges = [
    "Think Before You Prompt",
    "Context Reuse",
    "One Prompt, One Goal",
    "Reduce Follow-ups",
    "Be Specific",
    "Reuse Your Work",
    "Reflect and Improve",
  ];

  const earnedChallenges = challenges.filter(
    (_, index) => completed[index]
  );

  const points = earnedChallenges.length * 50;

  const transactions = earnedChallenges.map((title) => ({
    title,
    type: "Challenge reward",
    points: "+50",
  }));


  return (
    <div className="space-y-space-xl">
      <div>
        <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
          Rewards
        </span>

        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          Wallet
        </h1>

        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Track your rewards and points earned.
        </p>
      </div>

      <SolanaWalletCard />

      <div className="flex flex-wrap gap-3 mt-4">
        <WalletButton />
      </div>


      <div className="relative overflow-hidden rounded-2xl bg-primary-container text-on-primary-container p-space-xl">
        <div className="absolute right-0 top-0 opacity-10">
          <Icon name="account_balance_wallet" size={180} />
        </div>

        <div className="relative space-y-space-lg">
          <div className="flex items-center gap-space-sm">
            <Icon name="stars" size={28} />
            <span className="font-label-lg text-label-lg">
              ComputeLess points
            </span>
          </div>

          <div>
            <h2 className="font-display-lg text-display-lg">
              {points}
            </h2>

            <p className="font-body-md text-body-md opacity-80">
              Available points
            </p>
          </div>

          <div className="flex flex-wrap gap-space-md">
            <div className="bg-white/10 rounded-lg px-space-md py-space-sm">
              <span className="font-label-sm text-label-sm">
                Total earned
              </span>
              <p className="font-title-md text-title-md">
                {points} pts
              </p>
            </div>

            <div className="bg-white/10 rounded-lg px-space-md py-space-sm">
              <span className="font-label-sm text-label-sm">
                Redeemed
              </span>
              <p className="font-title-md text-title-md">
                0 pts
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-space-sm border-b border-outline-variant">
        {["overview", "history"].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-space-md py-space-sm font-label-lg text-label-lg border-b-2 transition-colors ${tab === t
              ? "border-primary text-primary"
              : "border-transparent text-on-surface-variant"
              }`}
          >
            {t === "overview" ? "Overview" : "Transaction history"}
          </button>
        ))}
      </div>

      {tab === "overview" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <div className={`${card} space-y-space-md`}>
            <Icon name="redeem" size={36} className="text-secondary" />

            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Rewards coming soon
            </h2>

            <p className="font-body-md text-body-md text-on-surface-variant">
              Your points are being tracked. Reward redemption options can be
              connected in a future update.
            </p>
          </div>

          <div className={`${card} space-y-space-md`}>
            <Icon name="trending_up" size={36} className="text-secondary" />

            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Keep earning
            </h2>

            <p className="font-body-md text-body-md text-on-surface-variant">
              Complete challenges and unlock achievements to build your points.
            </p>
          </div>
        </div>
      ) : (
        <div className={`${card} space-y-space-md`}>
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Recent transactions
          </h2>

          {transactions.length === 0 ? (
            <p className="font-body-md text-body-md text-on-surface-variant">
              No rewards earned yet. Complete a challenge to get started.
            </p>
          ) : (
            transactions.map((t, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-space-md border-b border-outline-variant last:border-0 py-space-md"
              >
                <div className="flex items-center gap-space-md">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed/40 flex items-center justify-center text-on-secondary-fixed-variant">
                    <Icon name="add" />
                  </div>

                  <div>
                    <p className="font-label-lg text-label-lg text-on-surface">
                      {t.title}
                    </p>

                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {t.type}
                    </p>
                  </div>
                </div>

                <span className="font-title-md text-title-md text-secondary">
                  {t.points} pts
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

/* ---------------- PAGE SWITCHER ---------------- */

function PageContent({ active, setActive, completed, setCompleted }) {
  switch (active) {
    case "dashboard":
      return <Dashboard setActive={setActive} completed={completed} />;

    case "ai-agent":
      return <AIAgentPage />;

    case "insights":
      return <InsightsPage completed={completed} />;

    case "challenges":
      return <ChallengesPage completed={completed} setCompleted={setCompleted} />;

    case "achievements":
      return <AchievementsPage completed={completed} />;

    case "wallet":
      return <WalletPage />;

    default:
      return <Dashboard setActive={setActive} />;
  }
}

/* ---------------- APP ---------------- */

export default function App() {
  const [active, setActive] = useState("dashboard");\n  const [completed, setCompleted] = usePersistentState("computeless_challenges", [true, true, true, true, false, false, false]);

  return (
    <>
      <Sidebar active={active} setActive={setActive} />

      <div className="lg:pl-64">
        <TopBar setActive={setActive} />

        <main className="relative pt-16 pb-20 lg:pb-space-xl bg-surface min-h-screen">
          <div className="w-full px-margin py-space-lg">
            <PageContent active={active} setActive={setActive} completed={completed} setCompleted={setCompleted} />
          </div>
        </main>
      </div>

      <MobileNav active={active} setActive={setActive} />
    </>
  );
}