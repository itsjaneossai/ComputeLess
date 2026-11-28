
import {
  demoProfile,
  mockUsage,
  mockInsights,
  mockRecommendations,
  mockChallenges,
  mockAchievements,
  mockWallet,
  mockDashboard,
} from "../data/mockData";

const STORAGE_KEY = "computeless_demo_database_v1";

function loadDatabase() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function saveDatabase(database) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
}

function createInitialDatabase() {
  return {
    profile: demoProfile,
    usage: mockUsage,
    insights: mockInsights,
    recommendations: mockRecommendations,
    challenges: mockChallenges,
    achievements: mockAchievements,
    wallet: mockWallet,
    dashboard: mockDashboard,
  };
}

export function getDatabase() {
  const database = loadDatabase();

  if (database) return database;

  const initial = createInitialDatabase();
  saveDatabase(initial);

  return initial;
}

export function resetDemoDatabase() {
  const initial = createInitialDatabase();
  saveDatabase(initial);
  return initial;
}

export function getProfile() {
  return getDatabase().profile;
}

export function getUsage() {
  return getDatabase().usage;
}

export function addUsageRecord(record) {
  const database = getDatabase();

  database.usage.unshift({
    id: crypto.randomUUID(),
    date: new Date().toISOString().slice(0, 10),
    ...record,
  });

  saveDatabase(database);
  return database.usage;
}

export function getInsights() {
  return getDatabase().insights;
}

export function getRecommendations() {
  return getDatabase().recommendations;
}

export function updateRecommendation(id, status) {
  const database = getDatabase();

  database.recommendations = database.recommendations.map((item) =>
    item.id === id ? { ...item, status } : item
  );

  saveDatabase(database);
  return database.recommendations;
}

export function getChallenges() {
  return getDatabase().challenges;
}

export function updateChallengeProgress(id, progress) {
  const database = getDatabase();

  database.challenges = database.challenges.map((item) =>
    item.id === id
      ? { ...item, progress: Math.min(progress, item.goal) }
      : item
  );

  saveDatabase(database);
  return database.challenges;
}

export function getAchievements() {
  return getDatabase().achievements;
}

export function getWallet() {
  return getDatabase().wallet;
}

export function getDashboard() {
  return getDatabase().dashboard;
}
