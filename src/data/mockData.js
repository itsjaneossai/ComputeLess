
export const demoProfile = {
  id: "demo-user-001",
  name: "Demo User",
  email: "demo@computeless.app",
  plan: "Free",
  createdAt: "2026-11-01",
};

export const mockUsage = [
  {
    id: "usage-001",
    task: "Research sustainable packaging",
    model: "Gemini Flash",
    category: "Research",
    inputTokens: 1200,
    outputTokens: 450,
    estimatedCost: 0.002,
    efficiencyScore: 92,
    date: "2026-11-28",
  },
  {
    id: "usage-002",
    task: "Summarize meeting notes",
    model: "Gemini Flash",
    category: "Summarization",
    inputTokens: 800,
    outputTokens: 220,
    estimatedCost: 0.001,
    efficiencyScore: 96,
    date: "2026-11-27",
  },
  {
    id: "usage-003",
    task: "Write a marketing email",
    model: "Gemini Flash",
    category: "Writing",
    inputTokens: 1500,
    outputTokens: 600,
    estimatedCost: 0.003,
    efficiencyScore: 78,
    date: "2026-11-27",
  },
  {
    id: "usage-004",
    task: "Analyze customer feedback",
    model: "Gemini Flash",
    category: "Analysis",
    inputTokens: 2200,
    outputTokens: 700,
    estimatedCost: 0.004,
    efficiencyScore: 85,
    date: "2026-11-26",
  },
  {
    id: "usage-005",
    task: "Improve a coding prompt",
    model: "Gemini Flash",
    category: "Coding",
    inputTokens: 950,
    outputTokens: 300,
    estimatedCost: 0.002,
    efficiencyScore: 97,
    date: "2026-11-26",
  },
  {
    id: "usage-006",
    task: "Generate social media ideas",
    model: "Gemini Flash",
    category: "Writing",
    inputTokens: 1800,
    outputTokens: 900,
    estimatedCost: 0.004,
    efficiencyScore: 72,
    date: "2026-11-25",
  },
  {
    id: "usage-007",
    task: "Extract data from a report",
    model: "Gemini Flash",
    category: "Analysis",
    inputTokens: 1100,
    outputTokens: 350,
    estimatedCost: 0.002,
    efficiencyScore: 89,
    date: "2026-11-24",
  },
];

export const mockInsights = [
  {
    id: "insight-001",
    type: "optimization",
    title: "Shorter prompts could save resources",
    description:
      "Some of your writing tasks use longer instructions than necessary. Try specifying the output format and word limit upfront.",
    impact: "High",
    status: "new",
  },
  {
    id: "insight-002",
    type: "trend",
    title: "Your summarization tasks are efficient",
    description:
      "Your recent summarization tasks have consistently achieved high efficiency scores.",
    impact: "Positive",
    status: "new",
  },
  {
    id: "insight-003",
    type: "optimization",
    title: "Reuse recurring instructions",
    description:
      "Create reusable prompt templates for recurring writing and analysis tasks to reduce repeated context.",
    impact: "Medium",
    status: "new",
  },
];

export const mockRecommendations = [
  {
    id: "rec-001",
    title: "Use a concise writing template",
    description:
      "Add a fixed audience, tone and output length to your writing prompts.",
    estimatedSavings: "15–25% fewer prompt tokens",
    category: "Writing",
    status: "pending",
  },
  {
    id: "rec-002",
    title: "Reuse context for recurring tasks",
    description:
      "Save frequently used project context in a reusable template.",
    estimatedSavings: "10–20% fewer repeated tokens",
    category: "Workflow",
    status: "pending",
  },
  {
    id: "rec-003",
    title: "Limit unnecessary output",
    description:
      "Request short responses, tables or structured output where appropriate.",
    estimatedSavings: "Potentially fewer output tokens",
    category: "Prompting",
    status: "pending",
  },
];

export const mockChallenges = [
  {
    id: "challenge-001",
    title: "Prompt Minimalist",
    description: "Optimize 5 prompts this week.",
    goal: 5,
    progress: 3,
    reward: 100,
    unit: "points",
    status: "active",
  },
  {
    id: "challenge-002",
    title: "Reuse, Don't Repeat",
    description: "Use reusable prompt templates 3 times.",
    goal: 3,
    progress: 1,
    reward: 75,
    unit: "points",
    status: "active",
  },
  {
    id: "challenge-003",
    title: "Efficiency Explorer",
    description: "Review 5 AI efficiency insights.",
    goal: 5,
    progress: 4,
    reward: 150,
    unit: "points",
    status: "active",
  },
];

export const mockAchievements = [
  {
    id: "achievement-001",
    title: "First Optimization",
    description: "Optimized your first prompt.",
    icon: "sparkles",
    unlocked: true,
    dateEarned: "2026-11-20",
  },
  {
    id: "achievement-002",
    title: "Prompt Pro",
    description: "Optimized 10 prompts.",
    icon: "target",
    unlocked: true,
    dateEarned: "2026-11-25",
  },
  {
    id: "achievement-003",
    title: "Consistency Champion",
    description: "Complete 7 consecutive days of efficiency activity.",
    icon: "calendar-check",
    unlocked: false,
    dateEarned: null,
  },
  {
    id: "achievement-004",
    title: "Resource Guardian",
    description: "Complete 20 efficiency improvements.",
    icon: "leaf",
    unlocked: false,
    dateEarned: null,
  },
];

export const mockWallet = {
  connected: false,
  network: "Solana Devnet",
  balance: 0,
  transactions: [
    {
      id: "tx-demo-001",
      type: "demo contribution",
      amount: 0,
      status: "simulated",
      date: "2026-11-28",
    },
  ],
};

export const mockDashboard = {
  totalTasks: 24,
  optimizedTasks: 17,
  estimatedTokenSavings: 12500,
  estimatedEfficiency: 78,
  streak: 4,
  points: 325,
  weeklyActivity: [
    { day: "Mon", tasks: 4 },
    { day: "Tue", tasks: 6 },
    { day: "Wed", tasks: 3 },
    { day: "Thu", tasks: 5 },
    { day: "Fri", tasks: 2 },
    { day: "Sat", tasks: 3 },
    { day: "Sun", tasks: 1 },
  ],
};
