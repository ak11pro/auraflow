// AuraFlow API layer
// Backend is minimal (empty interface) — using localStorage for MVP data persistence
// Real backend integration points are marked with TODO for when backend methods are added

import type {
  ChatMessage,
  DailyContent,
  DailyXp,
  ExerciseLog,
  FitnessPlan,
  FoodAnalysis,
  HairReport,
  HealthLog,
  LeaderboardEntry,
  MeditationSession,
  SkinReport,
  UserProfile,
  WaterLog,
} from "../types";

const prefix = (principalId: string, key: string) =>
  `auraflow_${principalId}_${key}`;

function getItem<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function setItem<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// ─── Profile API ──────────────────────────────────────────────────────────────
export const profileApi = {
  get: (principalId: string): UserProfile | null =>
    getItem<UserProfile>(prefix(principalId, "profile")),

  save: (principalId: string, profile: UserProfile): void =>
    setItem(prefix(principalId, "profile"), profile),

  delete: (principalId: string): void =>
    localStorage.removeItem(prefix(principalId, "profile")),
};

// ─── Health API ───────────────────────────────────────────────────────────────
export const healthApi = {
  getLogs: (principalId: string): HealthLog[] =>
    getItem<HealthLog[]>(prefix(principalId, "health_logs")) ?? [],

  saveLog: (principalId: string, log: HealthLog): void => {
    const logs = healthApi.getLogs(principalId);
    const idx = logs.findIndex((l) => l.date === log.date);
    if (idx >= 0) logs[idx] = log;
    else logs.unshift(log);
    setItem(prefix(principalId, "health_logs"), logs.slice(0, 90));
  },

  getToday: (principalId: string): HealthLog | null => {
    const today = new Date().toISOString().split("T")[0];
    const logs = healthApi.getLogs(principalId);
    return logs.find((l) => l.date === today) ?? null;
  },
};

// ─── Water API ────────────────────────────────────────────────────────────────
export const waterApi = {
  getToday: (principalId: string): WaterLog => {
    const today = new Date().toISOString().split("T")[0];
    const stored = getItem<WaterLog>(prefix(principalId, `water_${today}`));
    return stored ?? { date: today, entries: [], totalMl: 0, goalMl: 2500 };
  },

  addEntry: (principalId: string, amountMl: number): WaterLog => {
    const log = waterApi.getToday(principalId);
    const entry = { time: new Date().toISOString(), amountMl };
    const updated: WaterLog = {
      ...log,
      entries: [...log.entries, entry],
      totalMl: log.totalMl + amountMl,
    };
    const today = new Date().toISOString().split("T")[0];
    setItem(prefix(principalId, `water_${today}`), updated);
    return updated;
  },
};

// ─── Skin API ─────────────────────────────────────────────────────────────────
export const skinApi = {
  getReports: (principalId: string): SkinReport[] =>
    getItem<SkinReport[]>(prefix(principalId, "skin_reports")) ?? [],

  saveReport: (principalId: string, report: SkinReport): void => {
    const reports = skinApi.getReports(principalId);
    setItem(
      prefix(principalId, "skin_reports"),
      [report, ...reports].slice(0, 20),
    );
  },

  getLatest: (principalId: string): SkinReport | null => {
    const reports = skinApi.getReports(principalId);
    return reports[0] ?? null;
  },
};

// ─── Hair API ─────────────────────────────────────────────────────────────────
export const hairApi = {
  getReports: (principalId: string): HairReport[] =>
    getItem<HairReport[]>(prefix(principalId, "hair_reports")) ?? [],

  saveReport: (principalId: string, report: HairReport): void => {
    const reports = hairApi.getReports(principalId);
    setItem(
      prefix(principalId, "hair_reports"),
      [report, ...reports].slice(0, 20),
    );
  },

  getLatest: (principalId: string): HairReport | null => {
    const reports = hairApi.getReports(principalId);
    return reports[0] ?? null;
  },
};

// ─── Fitness API ──────────────────────────────────────────────────────────────
export const fitnessApi = {
  getPlan: (principalId: string): FitnessPlan | null =>
    getItem<FitnessPlan>(prefix(principalId, "fitness_plan")),

  savePlan: (principalId: string, plan: FitnessPlan): void =>
    setItem(prefix(principalId, "fitness_plan"), plan),

  getLogs: (principalId: string): ExerciseLog[] =>
    getItem<ExerciseLog[]>(prefix(principalId, "exercise_logs")) ?? [],

  saveLog: (principalId: string, log: ExerciseLog): void => {
    const logs = fitnessApi.getLogs(principalId);
    setItem(prefix(principalId, "exercise_logs"), [log, ...logs].slice(0, 90));
  },
};

// ─── Meditation API ───────────────────────────────────────────────────────────
export const meditationApi = {
  getSessions: (principalId: string): MeditationSession[] =>
    getItem<MeditationSession[]>(prefix(principalId, "meditation_sessions")) ??
    [],

  saveSession: (principalId: string, session: MeditationSession): void => {
    const sessions = meditationApi.getSessions(principalId);
    setItem(
      prefix(principalId, "meditation_sessions"),
      [session, ...sessions].slice(0, 100),
    );
  },
};

// ─── Chat API ─────────────────────────────────────────────────────────────────
export const chatApi = {
  getMessages: (roomId: string): ChatMessage[] =>
    getItem<ChatMessage[]>(`auraflow_chat_${roomId}`) ?? [],

  saveMessage: (roomId: string, msg: ChatMessage): void => {
    const msgs = chatApi.getMessages(roomId);
    setItem(`auraflow_chat_${roomId}`, [...msgs, msg].slice(-200));
  },
};

// ─── Content API ──────────────────────────────────────────────────────────────
export const contentApi = {
  getAll: (): DailyContent[] => SAMPLE_CONTENT,
  getToday: (): DailyContent =>
    SAMPLE_CONTENT[new Date().getDay() % SAMPLE_CONTENT.length],
};

// ─── Leaderboard API ──────────────────────────────────────────────────────────
export const leaderboardApi = {
  getWeekly: (): LeaderboardEntry[] => SAMPLE_LEADERBOARD,
};

// ─── Food Analysis API ────────────────────────────────────────────────────────
export const foodApi = {
  // In MVP, returns a mock analysis — real AI integration via HTTP outcalls TBD
  analyzeMock: (foodName?: string): FoodAnalysis => ({
    foodName: foodName ?? "Mixed Meal",
    calories: Math.floor(200 + Math.random() * 400),
    proteinG: Math.floor(10 + Math.random() * 30),
    carbsG: Math.floor(20 + Math.random() * 50),
    fatG: Math.floor(5 + Math.random() * 20),
    vitamins: {
      "Vitamin C": "15mg",
      "Vitamin A": "120mcg",
      "Vitamin D": "2mcg",
    },
    minerals: { Iron: "2.5mg", Calcium: "80mg", Potassium: "320mg" },
    confidence: 0.85,
  }),
};

// ─── Sample Data ──────────────────────────────────────────────────────────────
const SAMPLE_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    userId: "a1",
    username: "zenmaster99",
    weeklyXp: 420,
    streak: 21,
    level: 8,
  },
  {
    rank: 2,
    userId: "a2",
    username: "glowup_star",
    weeklyXp: 385,
    streak: 14,
    level: 7,
  },
  {
    rank: 3,
    userId: "a3",
    username: "focus_monk",
    weeklyXp: 350,
    streak: 10,
    level: 6,
  },
  {
    rank: 4,
    userId: "a4",
    username: "calm_warrior",
    weeklyXp: 320,
    streak: 9,
    level: 6,
  },
  {
    rank: 5,
    userId: "a5",
    username: "daily_grind",
    weeklyXp: 295,
    streak: 7,
    level: 5,
  },
  {
    rank: 6,
    userId: "a6",
    username: "breathwork_pro",
    weeklyXp: 270,
    streak: 6,
    level: 5,
  },
  {
    rank: 7,
    userId: "a7",
    username: "mindful_beast",
    weeklyXp: 245,
    streak: 5,
    level: 4,
  },
  {
    rank: 8,
    userId: "a8",
    username: "fitflow_42",
    weeklyXp: 210,
    streak: 4,
    level: 4,
  },
  {
    rank: 9,
    userId: "a9",
    username: "inner_peace_x",
    weeklyXp: 185,
    streak: 3,
    level: 3,
  },
  {
    rank: 10,
    userId: "a10",
    username: "morningritual",
    weeklyXp: 160,
    streak: 2,
    level: 3,
  },
];

const SAMPLE_CONTENT: DailyContent[] = [
  {
    id: "q1",
    type: "quote",
    title: "Consistency is the key",
    body: "Small daily improvements are the key to staggering long-term results.",
    author: "Robin Sharma",
    date: new Date().toISOString().split("T")[0],
    tags: ["motivation", "discipline"],
  },
  {
    id: "q2",
    type: "quote",
    title: "The power of now",
    body: "You don't have to be great to start, but you have to start to be great.",
    author: "Zig Ziglar",
    date: new Date().toISOString().split("T")[0],
    tags: ["action", "growth"],
  },
  {
    id: "s1",
    type: "story",
    title: "Elon Musk's Daily Discipline",
    body: "Despite running multiple companies, Musk dedicates 30 minutes daily to exercise and values sleep as essential for cognitive performance. His secret? Ruthless prioritization and time-blocking in 5-minute increments.",
    author: "AuraFlow",
    date: new Date().toISOString().split("T")[0],
    tags: ["success", "productivity"],
  },
  {
    id: "s2",
    type: "speech",
    title: "You are capable of more",
    body: "Every champion was once a contender who refused to give up. Your body is capable of far more than your mind allows. The gap between where you are and where you want to be is filled by daily, consistent action.",
    author: "AuraFlow AI",
    date: new Date().toISOString().split("T")[0],
    tags: ["motivation", "strength"],
  },
];
