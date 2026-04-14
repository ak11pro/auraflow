import { u as useNavigate, b as useInternetIdentity, d as useGetProfile, r as reactExports, j as jsxRuntimeExports, e as cn } from "./index-72IJiV0A.js";
import { G as GlowIcon } from "./AnimatedIcon-CKwjUXeO.js";
import { c as createLucideIcon, g as getTimeGreeting, R as ROUTES, D as Dumbbell, B as Brain, a as BottomNav, T as TRIAL_DURATION_DAYS } from "./BottomNav-Bf5OJ_Ex.js";
import { G as GlassCard } from "./GlassCard-BJRmFd11.js";
import { S as StreakBadge, X as XPBar, D as DailyXPBadge } from "./XPBar-DaZT0HM7.js";
import { u as useDailyXp, a as useTotalXp, b as useStreak, c as useDailyTasks, d as useCompleteTask } from "./useXP-JaA3v6yD.js";
import { F as Flame } from "./flame-B4PMGgcX.js";
import { S as Sparkles } from "./sparkles-DG_E5agH.js";
import { D as Droplets } from "./droplets-B80Td97V.js";
import { M as Moon, U as Utensils } from "./utensils-DpadE2v5.js";
import { T as Trophy } from "./trophy-DmGw_QBJ.js";
import { Z as Zap } from "./zap-S60-226R.js";
import "./date-C_C6dkOA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
      key: "knzxuh"
    }
  ],
  [
    "path",
    {
      d: "M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
      key: "2jd2cc"
    }
  ],
  [
    "path",
    {
      d: "M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
      key: "rd2r6e"
    }
  ]
];
const Waves = createLucideIcon("waves", __iconNode);
const AURA_MOODS = [
  { label: "Calm & Centered", emoji: "🌊", color: "oklch(0.68 0.21 188)" },
  { label: "Focused & Sharp", emoji: "⚡", color: "oklch(0.62 0.22 270)" },
  { label: "High Energy", emoji: "🔥", color: "oklch(0.72 0.22 45)" },
  { label: "Radiant & Glowing", emoji: "✨", color: "oklch(0.75 0.18 100)" }
];
const DAILY_QUOTES = [
  {
    text: "Every day is a chance to become a better version of yourself.",
    author: "Aura AI"
  },
  {
    text: "Small consistent actions build extraordinary results over time.",
    author: "James Clear"
  },
  {
    text: "Your body is your most powerful machine. Fuel it wisely.",
    author: "Aura AI"
  },
  {
    text: "The mind is everything. What you think, you become.",
    author: "Buddha"
  },
  {
    text: "Discipline is choosing between what you want now and what you want most.",
    author: "Abraham Lincoln"
  },
  {
    text: "Take care of your body. It's the only place you have to live.",
    author: "Jim Rohn"
  },
  {
    text: "You are one decision away from a completely different life.",
    author: "Mel Robbins"
  }
];
const FEATURE_GRID = [
  {
    route: ROUTES.SKIN,
    label: "Skin AI",
    icon: Sparkles,
    animation: "pulse-glow",
    color: "primary"
  },
  {
    route: ROUTES.HAIR,
    label: "Hair AI",
    icon: Waves,
    animation: "wave",
    color: "accent"
  },
  {
    route: ROUTES.FITNESS,
    label: "Fitness",
    icon: Dumbbell,
    animation: "breathing",
    color: "primary"
  },
  {
    route: ROUTES.MEDITATION,
    label: "Meditate",
    icon: Brain,
    animation: "breathing",
    color: "accent"
  },
  {
    route: ROUTES.WATER,
    label: "Hydration",
    icon: Droplets,
    animation: "wave",
    color: "accent"
  },
  {
    route: ROUTES.HEALTH,
    label: "Health",
    icon: Moon,
    animation: "pulse-glow",
    color: "primary"
  },
  {
    route: ROUTES.CONTENT,
    label: "Wisdom",
    icon: Utensils,
    animation: "float",
    color: "primary"
  },
  {
    route: ROUTES.LEADERBOARD,
    label: "Ranks",
    icon: Trophy,
    animation: "streak-pulse",
    color: "accent"
  }
];
const STAT_ITEMS = [
  {
    key: "water",
    label: "Water",
    icon: "💧",
    unit: "ml",
    goal: 2500,
    storageKey: "auraflow_water",
    color: "oklch(0.68 0.21 188)",
    glowColor: "rgba(0,229,255,0.25)",
    route: ROUTES.WATER
  },
  {
    key: "exercise",
    label: "Exercise",
    icon: "🏋️",
    unit: "min",
    goal: 30,
    storageKey: "auraflow_exercise",
    color: "oklch(0.62 0.22 270)",
    glowColor: "rgba(124,77,255,0.25)",
    route: ROUTES.FITNESS
  },
  {
    key: "sleep",
    label: "Sleep",
    icon: "😴",
    unit: "hrs",
    goal: 8,
    storageKey: "auraflow_sleep",
    color: "oklch(0.65 0.18 300)",
    glowColor: "rgba(180,100,255,0.25)",
    route: ROUTES.HEALTH
  },
  {
    key: "calories",
    label: "Calories",
    icon: "🍽️",
    unit: "kcal",
    goal: 2e3,
    storageKey: "auraflow_calories",
    color: "oklch(0.72 0.22 45)",
    glowColor: "rgba(255,160,0,0.25)",
    route: ROUTES.HEALTH
  },
  {
    key: "meditation",
    label: "Meditation",
    icon: "🧘",
    unit: "min",
    goal: 10,
    storageKey: "auraflow_meditation",
    color: "oklch(0.70 0.20 155)",
    glowColor: "rgba(0,200,140,0.25)",
    route: ROUTES.MEDITATION
  }
];
function getTodayKey() {
  return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
}
function loadStatValue(storageKey, principalId) {
  try {
    const raw = localStorage.getItem(
      `${storageKey}_${principalId}_${getTodayKey()}`
    );
    return raw ? Number(raw) : 0;
  } catch {
    return 0;
  }
}
function getTrialDaysRemaining(trialStartDate) {
  if (!trialStartDate) return TRIAL_DURATION_DAYS;
  const start = new Date(trialStartDate).getTime();
  const elapsed = Math.floor((Date.now() - start) / (1e3 * 60 * 60 * 24));
  return Math.max(0, TRIAL_DURATION_DAYS - elapsed);
}
function getDailyQuote() {
  const dayOfYear = Math.floor(Date.now() / (1e3 * 60 * 60 * 24));
  return DAILY_QUOTES[dayOfYear % DAILY_QUOTES.length];
}
function getDailyMood() {
  const dayOfYear = Math.floor(Date.now() / (1e3 * 60 * 60 * 24));
  return AURA_MOODS[dayOfYear % AURA_MOODS.length];
}
function XpParticleEffect({ particles }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: particles.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "pointer-events-none fixed z-50 font-bold font-display text-sm animate-fade-up select-none",
      style: {
        left: p.x,
        top: p.y,
        color: "oklch(0.65 0.19 45)",
        textShadow: "0 0 12px oklch(0.65 0.19 45 / 0.8)"
      },
      children: "+5 XP ⭐"
    },
    p.id
  )) });
}
function StatCard({ stat, value }) {
  const pct = Math.min(100, Math.round(value / stat.goal * 100));
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => navigate({ to: stat.route }),
      className: "flex-shrink-0 w-32 rounded-2xl p-3 text-left transition-all active:scale-95",
      style: {
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)"
      },
      "data-ocid": `stat-card-${stat.key}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-9 h-9 rounded-xl flex items-center justify-center mb-2 text-xl",
            style: {
              background: stat.glowColor,
              boxShadow: `0 0 10px ${stat.glowColor}`
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-breathing", style: { display: "inline-block" }, children: stat.icon })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-body mb-0.5", children: stat.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "text-sm font-bold font-display",
            style: { color: stat.color },
            children: [
              value,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-normal text-muted-foreground ml-0.5", children: stat.unit })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 h-1 rounded-full bg-muted/40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full rounded-full transition-all duration-700",
            style: {
              width: `${pct}%`,
              background: stat.color,
              boxShadow: `0 0 6px ${stat.color}`
            }
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground/60 mt-1", children: [
          pct,
          "% of goal"
        ] })
      ]
    }
  );
}
function TrialBanner({ daysRemaining }) {
  const navigate = useNavigate();
  const isUrgent = daysRemaining <= 7;
  const isExpired = daysRemaining <= 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick: () => navigate({ to: ROUTES.PREMIUM }),
      className: "w-full text-left rounded-2xl p-3.5 transition-all active:scale-[0.98]",
      style: {
        background: isUrgent ? "linear-gradient(135deg, rgba(255,60,60,0.15) 0%, rgba(255,120,0,0.15) 100%)" : "linear-gradient(135deg, rgba(124,77,255,0.12) 0%, rgba(0,229,255,0.08) 100%)",
        border: `1px solid ${isUrgent ? "rgba(255,80,0,0.3)" : "rgba(124,77,255,0.2)"}`,
        boxShadow: isUrgent ? "0 0 16px rgba(255,80,0,0.1)" : "none"
      },
      "data-ocid": "trial-banner",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 animate-pulse-glow",
            style: {
              background: isUrgent ? "rgba(255,80,0,0.2)" : "rgba(124,77,255,0.2)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Zap,
              {
                className: "w-4 h-4",
                style: { color: isUrgent ? "#ff8000" : "oklch(0.62 0.22 270)" }
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0 flex-1", children: isExpired ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs font-bold font-display",
              style: { color: "#ff6040" },
              children: "Trial Expired — Unlock Premium"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Continue your journey with AI features" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs font-bold font-display",
              style: { color: isUrgent ? "#ff8000" : "oklch(0.62 0.22 270)" },
              children: isUrgent ? `⚠️ Only ${daysRemaining} days left in your trial` : `${daysRemaining} days remaining in free trial`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: isUrgent ? "Upgrade now to keep all AI features" : "Tap to explore Premium — ₹99/month or 150 XP/week" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-base flex-shrink-0", children: "›" })
      ] })
    }
  );
}
function DailyQuoteCard() {
  const quote = getDailyQuote();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-2xl p-4 relative overflow-hidden",
      style: {
        background: "linear-gradient(135deg, rgba(124,77,255,0.08) 0%, rgba(0,229,255,0.06) 100%)",
        border: "1px solid rgba(0,229,255,0.12)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute -top-4 -right-4 w-16 h-16 rounded-full animate-pulse-glow",
            style: {
              background: "radial-gradient(circle, rgba(0,229,255,0.12) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-accent font-body mb-2 uppercase tracking-widest font-medium", children: "Daily Wisdom ✨" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground font-body leading-relaxed italic relative z-10", children: [
          '"',
          quote.text,
          '"'
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground mt-2 font-display font-medium", children: [
          "— ",
          quote.author
        ] })
      ]
    }
  );
}
function HomePage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: profile } = useGetProfile();
  const { data: xpData } = useDailyXp();
  const totalXp = useTotalXp();
  const streak = useStreak();
  const tasks = useDailyTasks();
  const { mutateAsync: completeTask } = useCompleteTask();
  const { text: greetingText, emoji: greetingEmoji } = getTimeGreeting();
  const [particles, setParticles] = reactExports.useState([]);
  const particleIdRef = reactExports.useRef(0);
  const mood = getDailyMood();
  const principalId = (identity == null ? void 0 : identity.getPrincipal().toString()) ?? "";
  const displayName = (profile == null ? void 0 : profile.displayName) ?? (identity == null ? void 0 : identity.getPrincipal().toString().slice(0, 8)) ?? "Champion";
  const earnedXp = (xpData == null ? void 0 : xpData.totalXp) ?? 0;
  const trialDays = getTrialDaysRemaining(profile == null ? void 0 : profile.trialStartDate);
  const [statValues, setStatValues] = reactExports.useState({});
  reactExports.useEffect(() => {
    if (!principalId) return;
    const values = {};
    for (const s of STAT_ITEMS) {
      values[s.key] = loadStatValue(s.storageKey, principalId);
    }
    setStatValues(values);
  }, [principalId]);
  const handleCompleteTask = reactExports.useCallback(
    async (taskId, e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const id = ++particleIdRef.current;
      const particle = {
        id,
        x: rect.left + rect.width / 2 - 30,
        y: rect.top - 10
      };
      setParticles((prev) => [...prev, particle]);
      setTimeout(
        () => setParticles((prev) => prev.filter((p) => p.id !== id)),
        1200
      );
      await completeTask(taskId);
    },
    [completeTask]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(XpParticleEffect, { particles }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-dvh pb-28 scrollbar-none overflow-x-hidden",
        style: {
          background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)"
        },
        "data-ocid": "home-page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-6 pb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body", children: [
                  greetingText,
                  " ",
                  greetingEmoji
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold font-display text-foreground truncate", children: displayName })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(StreakBadge, { streak, size: "sm" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => navigate({ to: ROUTES.PROFILE }),
                    className: "w-11 h-11 rounded-full border-2 overflow-hidden flex items-center justify-center transition-all hover:scale-105",
                    style: {
                      background: "rgba(124,77,255,0.15)",
                      borderColor: "rgba(124,77,255,0.4)",
                      boxShadow: "0 0 14px rgba(124,77,255,0.3)"
                    },
                    "aria-label": "Go to profile",
                    "data-ocid": "home-profile-avatar",
                    children: (profile == null ? void 0 : profile.avatarUrl) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: profile.avatarUrl,
                        alt: "Avatar",
                        className: "w-full h-full object-cover"
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-lg animate-pulse-glow",
                        style: { display: "inline-block" },
                        children: displayName.charAt(0).toUpperCase()
                      }
                    )
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(XPBar, { totalXp }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DailyXPBadge, { earned: earnedXp })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "relative overflow-hidden rounded-3xl p-5 animate-float",
              style: {
                background: `linear-gradient(135deg, oklch(0.62 0.22 270 / 0.22) 0%, ${mood.color}22 100%)`,
                border: `1px solid ${mood.color}44`,
                boxShadow: `0 0 32px ${mood.color}18, 0 8px 32px rgba(0,0,0,0.4)`
              },
              "data-ocid": "aura-card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute -top-10 -right-10 w-36 h-36 rounded-full animate-pulse-glow pointer-events-none",
                    style: {
                      background: `radial-gradient(circle, ${mood.color}28 0%, transparent 70%)`
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute -bottom-8 -left-8 w-28 h-28 rounded-full animate-breathing pointer-events-none",
                    style: {
                      background: "radial-gradient(circle, oklch(0.62 0.22 270 / 0.12) 0%, transparent 70%)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex items-start justify-between gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-body mb-1 uppercase tracking-widest", children: "Today's Aura" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[22px] font-bold font-display text-foreground mb-0.5 leading-tight", children: [
                      mood.emoji,
                      " ",
                      mood.label
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body mb-4", children: [
                      tasks.filter((t) => t.completed).length,
                      "/",
                      tasks.length,
                      " tasks completed today"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => navigate({ to: ROUTES.MEDITATION }),
                        className: "btn-primary px-5 text-sm h-10 inline-flex items-center gap-1.5",
                        style: {
                          height: "40px",
                          boxShadow: `0 0 20px ${mood.color}44`
                        },
                        "data-ocid": "start-session-btn",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-3.5 h-3.5" }),
                          "Start Session"
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-16 h-16 rounded-full animate-breathing",
                      style: {
                        background: `radial-gradient(circle at 35% 30%, rgba(220,200,255,0.85), ${mood.color} 45%, rgba(20,10,40,0.9))`,
                        boxShadow: `0 0 28px ${mood.color}70`
                      }
                    }
                  ) })
                ] })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 mb-2.5 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold font-display text-muted-foreground uppercase tracking-wider", children: "Today's Stats" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => navigate({ to: ROUTES.HEALTH }),
                  className: "text-[10px] text-accent font-body",
                  children: "View all →"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex gap-2.5 overflow-x-auto scrollbar-none px-4 pb-1",
                "data-ocid": "stats-scroll",
                children: STAT_ITEMS.map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatCard,
                  {
                    stat,
                    value: statValues[stat.key] ?? 0
                  },
                  stat.key
                ))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold font-display text-muted-foreground uppercase tracking-wider mb-3", children: "Your Tools" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: FEATURE_GRID.map(
              ({ route, label, icon: Icon, animation, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => navigate({ to: route }),
                  className: "flex flex-col items-center gap-1.5 p-2.5 rounded-2xl transition-all active:scale-95 hover:bg-white/[0.06]",
                  style: {
                    background: "rgba(255,255,255,0.035)",
                    border: "1px solid rgba(255,255,255,0.065)"
                  },
                  "data-ocid": `feature-${label.toLowerCase().replace(/\s/g, "-")}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      GlowIcon,
                      {
                        animation,
                        size: "sm",
                        variant: color === "primary" ? "primary" : "accent",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Icon,
                          {
                            className: "w-4 h-4",
                            style: {
                              color: color === "primary" ? "oklch(0.62 0.22 270)" : "oklch(0.68 0.21 188)"
                            }
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground font-body leading-tight text-center", children: label })
                  ]
                },
                route
              )
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            GlassCard,
            {
              hover: true,
              glow: "accent",
              onClick: () => navigate({ to: ROUTES.CHAT }),
              "data-ocid": "ai-chat-cta",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-10 h-10 rounded-2xl flex items-center justify-center animate-breathing",
                    style: {
                      background: "rgba(0,229,255,0.12)",
                      border: "1px solid rgba(0,229,255,0.22)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      MessageCircle,
                      {
                        className: "w-5 h-5",
                        style: { color: "oklch(0.68 0.21 188)" }
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Talk to Aura AI" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: "Your calm guide is here 🌊" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-lg flex-shrink-0", children: "›" })
              ] })
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold font-display text-muted-foreground uppercase tracking-wider", children: "Daily Tasks" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-[10px] font-bold font-display",
                  style: { color: "oklch(0.68 0.21 188)" },
                  children: [
                    tasks.filter((t) => t.completed).length,
                    "/",
                    tasks.length,
                    " done"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-muted/30 overflow-hidden mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full rounded-full transition-all duration-700",
                style: {
                  width: `${tasks.length > 0 ? tasks.filter((t) => t.completed).length / tasks.length * 100 : 0}%`,
                  background: "linear-gradient(90deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                  boxShadow: "0 0 8px oklch(0.62 0.22 270 / 0.5)"
                }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: tasks.map((task) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: cn(
                  "relative rounded-2xl transition-all duration-300",
                  task.completed ? "opacity-70" : ""
                ),
                onClick: task.completed ? void 0 : (e) => handleCompleteTask(task.id, e),
                onKeyDown: task.completed ? void 0 : (e) => {
                  if (e.key === "Enter" || e.key === " ")
                    handleCompleteTask(
                      task.id,
                      e
                    );
                },
                role: task.completed ? void 0 : "button",
                tabIndex: task.completed ? void 0 : 0,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  GlassCard,
                  {
                    padding: "sm",
                    hover: !task.completed,
                    "data-ocid": `task-${task.id}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: cn(
                            "text-xl transition-all",
                            task.completed ? "grayscale opacity-60" : "animate-pulse-glow"
                          ),
                          style: { display: "inline-block" },
                          children: task.icon
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: cn(
                            "text-sm font-medium font-body truncate transition-all",
                            task.completed ? "line-through text-muted-foreground" : "text-foreground"
                          ),
                          children: task.label
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-shrink-0 flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "span",
                          {
                            className: "text-xs font-bold font-display",
                            style: {
                              color: task.completed ? "oklch(0.58 0.18 140)" : "oklch(0.65 0.19 45)"
                            },
                            children: [
                              "+",
                              task.xpReward,
                              " XP"
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: cn(
                              "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                              task.completed ? "border-transparent scale-110" : "border-primary/40"
                            ),
                            style: task.completed ? {
                              background: "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                              boxShadow: "0 0 8px oklch(0.62 0.22 270 / 0.5)"
                            } : {},
                            children: task.completed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-white font-bold", children: "✓" })
                          }
                        )
                      ] })
                    ] })
                  }
                )
              },
              task.id
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrialBanner, { daysRemaining: trialDays }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            GlassCard,
            {
              hover: true,
              glow: "primary",
              onClick: () => navigate({ to: ROUTES.LEADERBOARD }),
              "data-ocid": "leaderboard-cta",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-10 h-10 rounded-2xl flex items-center justify-center animate-streak-pulse",
                    style: {
                      background: "rgba(124,77,255,0.15)",
                      border: "1px solid rgba(124,77,255,0.25)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Trophy,
                      {
                        className: "w-5 h-5",
                        style: { color: "oklch(0.62 0.22 270)" }
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Weekly Leaderboard" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "See how you rank globally 🌍" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-bold font-display",
                    style: {
                      background: "rgba(124,77,255,0.2)",
                      color: "oklch(0.62 0.22 270)"
                    },
                    children: "Top 50"
                  }
                )
              ] })
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DailyQuoteCard, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
        ]
      }
    )
  ] });
}
export {
  HomePage as default
};
