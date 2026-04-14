import { u as useNavigate, b as useInternetIdentity, r as reactExports, j as jsxRuntimeExports } from "./index-72IJiV0A.js";
import { G as GlowIcon } from "./AnimatedIcon-CKwjUXeO.js";
import { H as Heart, M as MOOD_LABELS, R as ROUTES, b as MOOD_EMOJIS, B as Brain, a as BottomNav } from "./BottomNav-Bf5OJ_Ex.js";
import { G as GlassCard } from "./GlassCard-BJRmFd11.js";
import { h as healthApi } from "./api-DcEjDksj.js";
import { U as Utensils, M as Moon } from "./utensils-DpadE2v5.js";
import { F as Flame } from "./flame-B4PMGgcX.js";
import { A as ArrowLeft } from "./arrow-left-CIpu66Ye.js";
import { T as TrendingUp } from "./trending-up-BcHYRniu.js";
const TODAY = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
const WEEKLY_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function getMoodColor(mood) {
  const map = {
    1: "oklch(0.55 0.22 25)",
    2: "oklch(0.65 0.16 45)",
    3: "oklch(0.72 0.14 120)",
    4: "oklch(0.68 0.21 188)",
    5: "oklch(0.62 0.22 270)"
  };
  return map[mood] ?? "rgba(255,255,255,0.3)";
}
const AI_HEALTH_TIPS = {
  low_calories: [
    "Your calorie intake looks low today. Ensure you're fueling your body adequately — skipping nutrition slows metabolism. 🍽️",
    "Under 1200 calories may leave you fatigued. Try adding a protein-rich snack to hit your maintenance target. 💪"
  ],
  good_calories: [
    "Great nutrition today! Pair it with hydration and 7–8h sleep for maximum recovery. ✨",
    "Solid calorie intake. Focus on the quality — lean protein, complex carbs, healthy fats. 🥗"
  ],
  low_sleep: [
    "You slept under 7 hours. Even one night of poor sleep raises cortisol by 37%. Aim for 8 hours tonight. 😴",
    "Sleep debt accumulates fast. Try a 10-min wind-down routine: no screens, dim lights, breathing exercise. 🌙"
  ],
  good_sleep: [
    "Excellent sleep! This is when growth hormone is released and memories are consolidated. Keep it up. 🌟",
    "8 hours of sleep = better skin, sharper focus, stronger immune system. You're doing it right. 💫"
  ],
  low_mood: [
    "Feeling down? Take 3 slow breaths. 'I am healing and growing stronger.' 🌊 A 5-minute walk helps too.",
    "Low mood often signals that your body needs something — rest, water, or connection. Check in with yourself gently. ✨"
  ],
  high_mood: [
    "High energy today! Ride this wave — tackle a workout, a creative task, or something you've been putting off. 🔥",
    "Your aura is strong today 🌟. Keep the streak going — consistency builds identity."
  ]
};
function getTip(log) {
  if (!log)
    return "Log today's health data to get your personalized AI tip. 💡";
  const tips = [];
  if (log.caloriesIn < 1200) tips.push(...AI_HEALTH_TIPS.low_calories);
  else tips.push(...AI_HEALTH_TIPS.good_calories);
  if (log.sleepHours < 7) tips.push(...AI_HEALTH_TIPS.low_sleep);
  else tips.push(...AI_HEALTH_TIPS.good_sleep);
  if (log.mood && log.mood <= 2) tips.push(...AI_HEALTH_TIPS.low_mood);
  else if (log.mood && log.mood >= 4) tips.push(...AI_HEALTH_TIPS.high_mood);
  return tips[Math.floor(Math.random() * tips.length)] ?? "Stay consistent — every small action compounds. 💪";
}
function HealthPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const principalId = (identity == null ? void 0 : identity.getPrincipal().toString()) ?? "guest";
  const [calories, setCalories] = reactExports.useState("");
  const [sleepHours, setSleepHours] = reactExports.useState("");
  const [sleepTime, setSleepTime] = reactExports.useState("");
  const [selectedMood, setSelectedMood] = reactExports.useState(null);
  const [note, setNote] = reactExports.useState("");
  const [todayLog, setTodayLog] = reactExports.useState(
    () => healthApi.getToday(principalId)
  );
  const [weekLogs, setWeekLogs] = reactExports.useState(
    () => healthApi.getLogs(principalId).slice(0, 7)
  );
  const [saved, setSaved] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (todayLog) {
      setCalories(todayLog.caloriesIn.toString());
      setSleepHours(todayLog.sleepHours.toString());
      if (todayLog.mood) setSelectedMood(todayLog.mood);
    }
  }, [todayLog]);
  function handleSave() {
    const log = {
      date: TODAY,
      caloriesIn: Number(calories) || 0,
      caloriesOut: 0,
      sleepHours: Number(sleepHours) || 0,
      sleepStart: sleepTime || void 0,
      mood: selectedMood ?? void 0
    };
    healthApi.saveLog(principalId, log);
    setTodayLog(log);
    setWeekLogs(healthApi.getLogs(principalId).slice(0, 7));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }
  const aiTip = getTip(todayLog);
  const maxCalories = Math.max(...weekLogs.map((l) => l.caloriesIn), 2500);
  const maxSleep = 10;
  const STATS = [
    {
      label: "Calories",
      value: (todayLog == null ? void 0 : todayLog.caloriesIn) ?? 0,
      unit: "kcal",
      icon: Utensils,
      color: "accent",
      maxVal: 2500
    },
    {
      label: "Sleep",
      value: (todayLog == null ? void 0 : todayLog.sleepHours) ?? 0,
      unit: "hrs",
      icon: Moon,
      color: "primary",
      maxVal: 10
    },
    {
      label: "Mood",
      value: (todayLog == null ? void 0 : todayLog.mood) ?? 0,
      unit: (todayLog == null ? void 0 : todayLog.mood) ? MOOD_LABELS[todayLog.mood] : "—",
      icon: Heart,
      color: "primary",
      maxVal: 5
    },
    {
      label: "Streak",
      value: weekLogs.filter((l) => l.caloriesIn > 0).length,
      unit: "days",
      icon: Flame,
      color: "accent",
      maxVal: 7
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh pb-24",
      style: {
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)"
      },
      "data-ocid": "health-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 pt-safe pt-6 pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: ROUTES.HOME }),
              className: "w-8 h-8 rounded-full flex items-center justify-center transition-smooth active:scale-90",
              style: { background: "rgba(255,255,255,0.06)" },
              "aria-label": "Go back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 text-muted-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold font-display text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Heart,
              {
                className: "w-5 h-5 animate-pulse-glow",
                style: { color: "oklch(0.62 0.22 270)" }
              }
            ),
            "Health Overview"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 flex flex-col gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", "data-ocid": "health-stats-grid", children: STATS.map(({ label, value, unit, icon: Icon, color }) => /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "md", hover: true, glow: color, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(GlowIcon, { animation: "pulse-glow", size: "sm", variant: color, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Icon,
                {
                  className: "w-4 h-4",
                  style: {
                    color: color === "primary" ? "oklch(0.62 0.22 270)" : "oklch(0.68 0.21 188)"
                  }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-xl",
                  style: label === "Mood" && value > 0 ? { display: "inline-block" } : { display: "none" },
                  children: label === "Mood" && value > 0 ? MOOD_EMOJIS[value] : null
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: label === "Mood" ? value > 0 ? value : "—" : value }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body", children: [
                unit,
                " · ",
                label
              ] })
            ] })
          ] }) }, label)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", "data-ocid": "health-log-form", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground mb-4", children: "Log Today's Health" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    htmlFor: "calories-input",
                    className: "text-xs text-muted-foreground font-body flex items-center gap-1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Utensils, { className: "w-3 h-3" }),
                      "Calories (kcal)"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "calories-input",
                    type: "number",
                    value: calories,
                    onChange: (e) => setCalories(e.target.value),
                    placeholder: "e.g. 2000",
                    className: "px-3 py-2.5 rounded-xl text-sm text-foreground font-body outline-none",
                    style: {
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)"
                    },
                    "data-ocid": "health-calories-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    htmlFor: "sleep-hours-input",
                    className: "text-xs text-muted-foreground font-body flex items-center gap-1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "w-3 h-3" }),
                      "Sleep (hours)"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "sleep-hours-input",
                    type: "number",
                    value: sleepHours,
                    onChange: (e) => setSleepHours(e.target.value),
                    placeholder: "e.g. 8",
                    min: 0,
                    max: 24,
                    step: 0.5,
                    className: "px-3 py-2.5 rounded-xl text-sm text-foreground font-body outline-none",
                    style: {
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)"
                    },
                    "data-ocid": "health-sleep-input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "label",
                {
                  htmlFor: "sleep-time-input",
                  className: "text-xs text-muted-foreground font-body flex items-center gap-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "w-3 h-3" }),
                    "Bedtime (optional)"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "sleep-time-input",
                  type: "time",
                  value: sleepTime,
                  onChange: (e) => setSleepTime(e.target.value),
                  className: "px-3 py-2.5 rounded-xl text-sm text-foreground font-body outline-none w-full",
                  style: {
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)"
                  },
                  "data-ocid": "health-sleep-time-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body mb-2 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-3 h-3" }),
                "How are you feeling?"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-between", "data-ocid": "mood-selector", children: [1, 2, 3, 4, 5].map((mood) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setSelectedMood(mood),
                  className: "flex flex-col items-center gap-1 p-2 rounded-xl transition-all active:scale-90",
                  style: selectedMood === mood ? {
                    background: `${getMoodColor(mood)}25`,
                    border: `1px solid ${getMoodColor(mood)}60`
                  } : { background: "transparent" },
                  "aria-label": MOOD_LABELS[mood],
                  "data-ocid": `mood-${mood}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-2xl",
                        style: {
                          display: "inline-block",
                          animation: selectedMood === mood ? "breathing 2s ease-in-out infinite" : "none"
                        },
                        children: MOOD_EMOJIS[mood]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground font-body", children: MOOD_LABELS[mood] })
                  ]
                },
                mood
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "daily-note-input",
                  className: "text-xs text-muted-foreground font-body",
                  children: "Daily Note (optional)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  id: "daily-note-input",
                  value: note,
                  onChange: (e) => setNote(e.target.value),
                  placeholder: "How did your day go? Any wins, challenges…",
                  rows: 2,
                  className: "px-3 py-2.5 rounded-xl text-sm text-foreground font-body outline-none resize-none",
                  style: {
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)"
                  },
                  "data-ocid": "health-note-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleSave,
                className: "btn-primary w-full flex items-center justify-center gap-2",
                "data-ocid": "health-save-btn",
                children: saved ? /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "✅ Saved! +5 XP" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4" }),
                  "Save Today's Log"
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "md", "data-ocid": "ai-health-tip", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 animate-pulse-glow",
                style: {
                  background: "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.3), oklch(0.68 0.21 188 / 0.3))"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Brain,
                  {
                    className: "w-4 h-4",
                    style: { color: "oklch(0.62 0.22 270)" }
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs font-semibold font-display mb-1",
                  style: { color: "oklch(0.62 0.22 270)" },
                  children: "AI Health Tip for Today"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/80 font-body leading-relaxed", children: aiTip })
            ] })
          ] }) }),
          weekLogs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", "data-ocid": "weekly-chart", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground mb-4", children: "Weekly Overview" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body mb-2 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Utensils, { className: "w-3 h-3" }),
                "Calories (last 7 days)"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-2 h-20", children: WEEKLY_DAYS.map((day, i) => {
                const log = weekLogs.find(
                  (_, li) => li === weekLogs.length - 1 - (6 - i)
                );
                const val = (log == null ? void 0 : log.caloriesIn) ?? 0;
                const barHeight = val > 0 ? Math.max(12, val / maxCalories * 80) : 4;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex-1 flex flex-col items-center gap-1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-full rounded-lg transition-all duration-500",
                          style: {
                            height: barHeight,
                            background: val > 0 ? "linear-gradient(180deg, oklch(0.62 0.22 270 / 0.8), oklch(0.68 0.21 188 / 0.6))" : "rgba(255,255,255,0.05)",
                            boxShadow: val > 0 ? "0 0 8px oklch(0.62 0.22 270 / 0.3)" : "none"
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground font-body", children: day })
                    ]
                  },
                  day
                );
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body mb-2 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "w-3 h-3" }),
                "Sleep hours (last 7 days)"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-2 h-16", children: WEEKLY_DAYS.map((day, i) => {
                const log = weekLogs.find(
                  (_, li) => li === weekLogs.length - 1 - (6 - i)
                );
                const val = (log == null ? void 0 : log.sleepHours) ?? 0;
                const barHeight = val > 0 ? Math.max(8, val / maxSleep * 64) : 4;
                const isGood = val >= 7;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex-1 flex flex-col items-center gap-1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-full rounded-lg transition-all duration-500",
                          style: {
                            height: barHeight,
                            background: val > 0 ? isGood ? "linear-gradient(180deg, oklch(0.68 0.21 188 / 0.8), oklch(0.55 0.18 240 / 0.6))" : "linear-gradient(180deg, oklch(0.65 0.22 25 / 0.8), oklch(0.72 0.16 45 / 0.6))" : "rgba(255,255,255,0.05)",
                            boxShadow: val > 0 ? isGood ? "0 0 6px oklch(0.68 0.21 188 / 0.3)" : "0 0 6px oklch(0.65 0.22 25 / 0.3)" : "none"
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground font-body", children: day })
                    ]
                  },
                  day
                );
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-2 h-2 rounded-sm",
                      style: {
                        background: "oklch(0.68 0.21 188 / 0.8)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: "≥7h Good" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-2 h-2 rounded-sm",
                      style: { background: "oklch(0.65 0.22 25 / 0.8)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: "Below target" })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold font-display text-muted-foreground uppercase tracking-wider", children: "Track More" }),
          [
            {
              to: ROUTES.WATER,
              emoji: "💧",
              label: "Water Tracking",
              desc: "Log daily hydration"
            },
            {
              to: ROUTES.SKIN,
              emoji: "✨",
              label: "Skin Analysis",
              desc: "AI skin care routine"
            },
            {
              to: ROUTES.HAIR,
              emoji: "💆",
              label: "Hair Analysis",
              desc: "AI hair growth tips"
            }
          ].map(({ to, emoji, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            GlassCard,
            {
              hover: true,
              glow: "primary",
              onClick: () => navigate({ to }),
              "data-ocid": `health-link-${label.toLowerCase().replace(/\s/g, "-")}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-2xl animate-pulse-glow",
                    style: { display: "inline-block" },
                    children: emoji
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: desc })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground ml-auto text-lg", children: "›" })
              ] })
            },
            to
          ))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
      ]
    }
  );
}
export {
  HealthPage as default
};
