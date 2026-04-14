import type { DailyTask } from "../types";

// ─── XP Constants ─────────────────────────────────────────────────────────────
export const XP_STORAGE_KEY = "auraflow_xp";
export const XP_PREMIUM_UNLOCK_COST = 150;
export const XP_DAILY_MAX = 50;
export const TRIAL_DURATION_DAYS = 30;
export const PREMIUM_PRICE_MONTHLY = 99;

// ─── Daily Tasks ──────────────────────────────────────────────────────────────
export const DAILY_TASKS: Omit<DailyTask, "completed">[] = [
  {
    id: "water_goal",
    label: "Drink 2.5L of water",
    xpReward: 5,
    category: "water",
    icon: "💧",
  },
  {
    id: "workout",
    label: "Complete a workout session",
    xpReward: 5,
    category: "exercise",
    icon: "💪",
  },
  {
    id: "meditation",
    label: "Meditate for 10 minutes",
    xpReward: 5,
    category: "meditation",
    icon: "🧘",
  },
  {
    id: "skincare_am",
    label: "Follow morning skincare routine",
    xpReward: 5,
    category: "skincare",
    icon: "✨",
  },
  {
    id: "skincare_pm",
    label: "Follow night skincare routine",
    xpReward: 5,
    category: "skincare",
    icon: "🌙",
  },
  {
    id: "haircare",
    label: "Complete hair care routine",
    xpReward: 5,
    category: "haircare",
    icon: "💆",
  },
  {
    id: "sleep_8h",
    label: "Sleep 8 hours",
    xpReward: 5,
    category: "sleep",
    icon: "😴",
  },
  {
    id: "nutrition",
    label: "Log your meals",
    xpReward: 5,
    category: "nutrition",
    icon: "🥗",
  },
  {
    id: "stretch",
    label: "Do your stretch routine",
    xpReward: 5,
    category: "exercise",
    icon: "🤸",
  },
  {
    id: "gratitude",
    label: "Practice gratitude",
    xpReward: 5,
    category: "meditation",
    icon: "🙏",
  },
];

// ─── Water Config ─────────────────────────────────────────────────────────────
export const WATER_GOAL_ML = 2500;
export const WATER_QUICK_OPTIONS = [150, 250, 350, 500];

// ─── Leaderboard Config ───────────────────────────────────────────────────────
export const LEADERBOARD_WEEKLY_RESET_DAY = 1; // Monday
export const LEADERBOARD_TOP_COUNT = 50;

// ─── Navigation Routes ────────────────────────────────────────────────────────
export const ROUTES = {
  SPLASH: "/",
  LOGIN: "/login",
  ONBOARDING: "/onboarding",
  HOME: "/home",
  CHAT: "/chat",
  HEALTH: "/health",
  WATER: "/water",
  SKIN: "/skin",
  HAIR: "/hair",
  FITNESS: "/fitness",
  MEDITATION: "/meditation",
  LEADERBOARD: "/leaderboard",
  PROFILE: "/profile",
  PREMIUM: "/premium",
  CONTENT: "/content",
  GAMES: "/games",
} as const;

// ─── Breathing Config ─────────────────────────────────────────────────────────
export const BREATHING_PATTERNS = {
  calm: [
    { phase: "inhale" as const, durationSeconds: 4, label: "Breathe In" },
    { phase: "hold" as const, durationSeconds: 7, label: "Hold" },
    { phase: "exhale" as const, durationSeconds: 8, label: "Breathe Out" },
    { phase: "rest" as const, durationSeconds: 2, label: "Rest" },
  ],
  energize: [
    { phase: "inhale" as const, durationSeconds: 4, label: "Breathe In" },
    { phase: "exhale" as const, durationSeconds: 4, label: "Breathe Out" },
  ],
  box: [
    { phase: "inhale" as const, durationSeconds: 4, label: "Breathe In" },
    { phase: "hold" as const, durationSeconds: 4, label: "Hold" },
    { phase: "exhale" as const, durationSeconds: 4, label: "Breathe Out" },
    { phase: "rest" as const, durationSeconds: 4, label: "Rest" },
  ],
};

// ─── Level Config ─────────────────────────────────────────────────────────────
export function getLevel(totalXp: number): number {
  return Math.floor(totalXp / 100) + 1;
}

export function getXpToNextLevel(totalXp: number): number {
  const currentLevelXp = (getLevel(totalXp) - 1) * 100;
  return totalXp - currentLevelXp;
}

export function getLevelProgress(totalXp: number): number {
  return (getXpToNextLevel(totalXp) / 100) * 100;
}

// ─── Greeting Config ──────────────────────────────────────────────────────────
export function getTimeGreeting(): { text: string; emoji: string } {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return { text: "Good Morning", emoji: "🌅" };
  if (hour >= 12 && hour < 17) return { text: "Good Afternoon", emoji: "🌄" };
  if (hour >= 17 && hour < 21) return { text: "Good Evening", emoji: "🌆" };
  return { text: "Good Night", emoji: "🌙" };
}

// ─── Mood Levels ─────────────────────────────────────────────────────────────
export const MOOD_EMOJIS: Record<number, string> = {
  1: "😔",
  2: "😐",
  3: "😊",
  4: "😄",
  5: "🔥",
};

export const MOOD_LABELS: Record<number, string> = {
  1: "Low",
  2: "Neutral",
  3: "Good",
  4: "Great",
  5: "Energized",
};

// ─── Nav Items ────────────────────────────────────────────────────────────────
export const BOTTOM_NAV_ITEMS = [
  { route: ROUTES.HOME, label: "Home", icon: "home" },
  { route: ROUTES.HEALTH, label: "Health", icon: "heart" },
  { route: ROUTES.FITNESS, label: "Fitness", icon: "dumbbell" },
  { route: ROUTES.MEDITATION, label: "Meditate", icon: "brain" },
  { route: ROUTES.PROFILE, label: "Profile", icon: "user" },
] as const;
