const prefix = (principalId, key) => `auraflow_${principalId}_${key}`;
function getItem(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function setItem(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
const healthApi = {
  getLogs: (principalId) => getItem(prefix(principalId, "health_logs")) ?? [],
  saveLog: (principalId, log) => {
    const logs = healthApi.getLogs(principalId);
    const idx = logs.findIndex((l) => l.date === log.date);
    if (idx >= 0) logs[idx] = log;
    else logs.unshift(log);
    setItem(prefix(principalId, "health_logs"), logs.slice(0, 90));
  },
  getToday: (principalId) => {
    const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const logs = healthApi.getLogs(principalId);
    return logs.find((l) => l.date === today) ?? null;
  }
};
const waterApi = {
  getToday: (principalId) => {
    const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const stored = getItem(prefix(principalId, `water_${today}`));
    return stored ?? { date: today, entries: [], totalMl: 0, goalMl: 2500 };
  },
  addEntry: (principalId, amountMl) => {
    const log = waterApi.getToday(principalId);
    const entry = { time: (/* @__PURE__ */ new Date()).toISOString(), amountMl };
    const updated = {
      ...log,
      entries: [...log.entries, entry],
      totalMl: log.totalMl + amountMl
    };
    const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    setItem(prefix(principalId, `water_${today}`), updated);
    return updated;
  }
};
const skinApi = {
  getReports: (principalId) => getItem(prefix(principalId, "skin_reports")) ?? [],
  saveReport: (principalId, report) => {
    const reports = skinApi.getReports(principalId);
    setItem(
      prefix(principalId, "skin_reports"),
      [report, ...reports].slice(0, 20)
    );
  },
  getLatest: (principalId) => {
    const reports = skinApi.getReports(principalId);
    return reports[0] ?? null;
  }
};
const hairApi = {
  getReports: (principalId) => getItem(prefix(principalId, "hair_reports")) ?? [],
  saveReport: (principalId, report) => {
    const reports = hairApi.getReports(principalId);
    setItem(
      prefix(principalId, "hair_reports"),
      [report, ...reports].slice(0, 20)
    );
  },
  getLatest: (principalId) => {
    const reports = hairApi.getReports(principalId);
    return reports[0] ?? null;
  }
};
const fitnessApi = {
  getPlan: (principalId) => getItem(prefix(principalId, "fitness_plan")),
  savePlan: (principalId, plan) => setItem(prefix(principalId, "fitness_plan"), plan),
  getLogs: (principalId) => getItem(prefix(principalId, "exercise_logs")) ?? [],
  saveLog: (principalId, log) => {
    const logs = fitnessApi.getLogs(principalId);
    setItem(prefix(principalId, "exercise_logs"), [log, ...logs].slice(0, 90));
  }
};
const meditationApi = {
  getSessions: (principalId) => getItem(prefix(principalId, "meditation_sessions")) ?? [],
  saveSession: (principalId, session) => {
    const sessions = meditationApi.getSessions(principalId);
    setItem(
      prefix(principalId, "meditation_sessions"),
      [session, ...sessions].slice(0, 100)
    );
  }
};
const chatApi = {
  getMessages: (roomId) => getItem(`auraflow_chat_${roomId}`) ?? [],
  saveMessage: (roomId, msg) => {
    const msgs = chatApi.getMessages(roomId);
    setItem(`auraflow_chat_${roomId}`, [...msgs, msg].slice(-200));
  }
};
const contentApi = {
  getAll: () => SAMPLE_CONTENT,
  getToday: () => SAMPLE_CONTENT[(/* @__PURE__ */ new Date()).getDay() % SAMPLE_CONTENT.length]
};
const leaderboardApi = {
  getWeekly: () => SAMPLE_LEADERBOARD
};
const SAMPLE_LEADERBOARD = [
  {
    rank: 1,
    userId: "a1",
    username: "zenmaster99",
    weeklyXp: 420,
    streak: 21,
    level: 8
  },
  {
    rank: 2,
    userId: "a2",
    username: "glowup_star",
    weeklyXp: 385,
    streak: 14,
    level: 7
  },
  {
    rank: 3,
    userId: "a3",
    username: "focus_monk",
    weeklyXp: 350,
    streak: 10,
    level: 6
  },
  {
    rank: 4,
    userId: "a4",
    username: "calm_warrior",
    weeklyXp: 320,
    streak: 9,
    level: 6
  },
  {
    rank: 5,
    userId: "a5",
    username: "daily_grind",
    weeklyXp: 295,
    streak: 7,
    level: 5
  },
  {
    rank: 6,
    userId: "a6",
    username: "breathwork_pro",
    weeklyXp: 270,
    streak: 6,
    level: 5
  },
  {
    rank: 7,
    userId: "a7",
    username: "mindful_beast",
    weeklyXp: 245,
    streak: 5,
    level: 4
  },
  {
    rank: 8,
    userId: "a8",
    username: "fitflow_42",
    weeklyXp: 210,
    streak: 4,
    level: 4
  },
  {
    rank: 9,
    userId: "a9",
    username: "inner_peace_x",
    weeklyXp: 185,
    streak: 3,
    level: 3
  },
  {
    rank: 10,
    userId: "a10",
    username: "morningritual",
    weeklyXp: 160,
    streak: 2,
    level: 3
  }
];
const SAMPLE_CONTENT = [
  {
    id: "q1",
    type: "quote",
    title: "Consistency is the key",
    body: "Small daily improvements are the key to staggering long-term results.",
    author: "Robin Sharma",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    tags: ["motivation", "discipline"]
  },
  {
    id: "q2",
    type: "quote",
    title: "The power of now",
    body: "You don't have to be great to start, but you have to start to be great.",
    author: "Zig Ziglar",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    tags: ["action", "growth"]
  },
  {
    id: "s1",
    type: "story",
    title: "Elon Musk's Daily Discipline",
    body: "Despite running multiple companies, Musk dedicates 30 minutes daily to exercise and values sleep as essential for cognitive performance. His secret? Ruthless prioritization and time-blocking in 5-minute increments.",
    author: "AuraFlow",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    tags: ["success", "productivity"]
  },
  {
    id: "s2",
    type: "speech",
    title: "You are capable of more",
    body: "Every champion was once a contender who refused to give up. Your body is capable of far more than your mind allows. The gap between where you are and where you want to be is filled by daily, consistent action.",
    author: "AuraFlow AI",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    tags: ["motivation", "strength"]
  }
];
export {
  hairApi as a,
  contentApi as b,
  chatApi as c,
  fitnessApi as f,
  healthApi as h,
  leaderboardApi as l,
  meditationApi as m,
  skinApi as s,
  waterApi as w
};
