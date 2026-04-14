import { u as useNavigate, r as reactExports, j as jsxRuntimeExports, e as cn } from "./index-72IJiV0A.js";
import { c as createLucideIcon, R as ROUTES, a as BottomNav } from "./BottomNav-Bf5OJ_Ex.js";
import { G as GlassCard } from "./GlassCard-BJRmFd11.js";
import { l as leaderboardApi } from "./api-DcEjDksj.js";
import { A as ArrowLeft } from "./arrow-left-CIpu66Ye.js";
import { T as Trophy } from "./trophy-DmGw_QBJ.js";
import { m as motion } from "./proxy-CY5XdeXb.js";
import { R as RefreshCw } from "./refresh-cw-BJxejjQQ.js";
import { F as Flame } from "./flame-B4PMGgcX.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode);
const CURRENT_USER_ID = "a5";
function getDaysUntilMonday() {
  const now = /* @__PURE__ */ new Date();
  const day = now.getDay();
  const daysUntil = day === 1 ? 7 : (8 - day) % 7;
  return daysUntil;
}
function getWeekRange() {
  const now = /* @__PURE__ */ new Date();
  const day = now.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diff);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  const fmt = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return `${fmt(monday)} – ${fmt(sunday)}`;
}
const PODIUM_CONFIG = [
  {
    idx: 1,
    size: "w-14 h-14",
    barHeight: "h-16",
    borderColor: "rgba(192,192,192,0.35)",
    bg: "rgba(192,192,192,0.12)",
    textColor: "rgba(192,192,192,0.9)",
    crown: "🥈",
    pillarBg: "rgba(192,192,192,0.08)"
  },
  {
    idx: 0,
    size: "w-16 h-16",
    barHeight: "h-24",
    borderColor: "oklch(0.62 0.22 270 / 0.5)",
    bg: "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.25), oklch(0.68 0.21 188 / 0.25))",
    textColor: "oklch(0.62 0.22 270)",
    crown: "🥇",
    pillarBg: "rgba(124,77,255,0.12)"
  },
  {
    idx: 2,
    size: "w-12 h-12",
    barHeight: "h-12",
    borderColor: "rgba(205,127,50,0.35)",
    bg: "rgba(205,127,50,0.12)",
    textColor: "rgba(205,127,50,0.9)",
    crown: "🥉",
    pillarBg: "rgba(205,127,50,0.08)"
  }
];
function PodiumCard({
  entry,
  config,
  delay
}) {
  if (!entry) return null;
  const isFirst = config.idx === 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "flex flex-col items-center gap-1",
      initial: { opacity: 0, y: 30 },
      animate: { opacity: 1, y: 0 },
      transition: { delay, duration: 0.5, type: "spring", stiffness: 200 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn("text-2xl", isFirst && "animate-streak-pulse"),
            style: { display: "inline-block" },
            children: config.crown
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "rounded-2xl flex items-center justify-center text-xl font-bold font-display overflow-hidden",
              config.size
            ),
            style: {
              background: config.bg,
              border: `1px solid ${config.borderColor}`,
              boxShadow: isFirst ? "0 0 24px oklch(0.62 0.22 270 / 0.35)" : void 0,
              color: config.textColor
            },
            children: entry.avatarUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: entry.avatarUrl,
                alt: entry.username,
                className: "w-full h-full object-cover"
              }
            ) : entry.username.charAt(0).toUpperCase()
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn(
              "flex flex-col items-center justify-start pt-2 rounded-t-xl w-16",
              config.barHeight
            ),
            style: { background: config.pillarBg },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-[10px] font-bold font-display text-foreground truncate w-full text-center px-1",
                  title: entry.username,
                  children: entry.username
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "text-[10px] font-medium",
                  style: { color: config.textColor },
                  children: [
                    entry.weeklyXp,
                    " XP"
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function LeaderboardPage() {
  const navigate = useNavigate();
  const allEntries = leaderboardApi.getWeekly();
  const entries = reactExports.useMemo(
    () => allEntries.map((e) => ({
      ...e,
      isCurrentUser: e.userId === CURRENT_USER_ID
    })),
    [allEntries]
  );
  const top3 = entries.slice(0, 3);
  const rest = entries.slice(3);
  const daysLeft = getDaysUntilMonday();
  const weekRange = getWeekRange();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh pb-24",
      style: {
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)"
      },
      "data-ocid": "leaderboard-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 pt-safe pt-6 pb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: ROUTES.HOME }),
              className: "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all active:scale-90",
              style: { background: "rgba(255,255,255,0.06)" },
              "aria-label": "Go back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 text-muted-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold font-display text-foreground flex items-center gap-2", children: [
              "Global Leaderboard",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Globe,
                {
                  className: "w-4 h-4 animate-pulse-glow flex-shrink-0",
                  style: { color: "oklch(0.68 0.21 188)" }
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: weekRange })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Trophy,
            {
              className: "w-5 h-5 animate-streak-pulse flex-shrink-0",
              style: { color: "oklch(0.72 0.16 60)" }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.1 },
            className: "mx-4 mb-4 flex items-center gap-2 px-4 py-2.5 rounded-2xl",
            style: {
              background: "rgba(0,229,255,0.07)",
              border: "1px solid rgba(0,229,255,0.18)"
            },
            "data-ocid": "leaderboard-reset-banner",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                RefreshCw,
                {
                  className: "w-3.5 h-3.5 flex-shrink-0",
                  style: { color: "oklch(0.68 0.21 188)" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "text-xs font-body",
                  style: { color: "oklch(0.68 0.21 188)" },
                  children: [
                    "Resets in",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold", children: [
                      daysLeft,
                      " day",
                      daysLeft !== 1 ? "s" : ""
                    ] }),
                    " ",
                    "• XP earned this week counts"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 flex flex-col gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "md", "data-ocid": "leaderboard-podium", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end justify-center gap-4 py-2", children: PODIUM_CONFIG.map((cfg, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            PodiumCard,
            {
              entry: top3[cfg.idx],
              config: cfg,
              delay: 0.15 + i * 0.08
            },
            cfg.idx
          )) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", "data-ocid": "leaderboard-list", children: rest.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, x: -20 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: 0.35 + i * 0.07, duration: 0.35 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: cn(
                    "glass-card p-3 flex items-center gap-3 transition-all",
                    entry.isCurrentUser && "glow-primary"
                  ),
                  style: entry.isCurrentUser ? {
                    border: "1px solid oklch(0.62 0.22 270 / 0.5)",
                    boxShadow: "0 0 18px oklch(0.62 0.22 270 / 0.25)"
                  } : void 0,
                  "data-ocid": `leaderboard-row-${entry.rank}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "text-sm font-bold font-display w-6 text-center flex-shrink-0",
                        style: {
                          color: entry.isCurrentUser ? "oklch(0.62 0.22 270)" : "oklch(0.55 0.008 264)"
                        },
                        children: [
                          "#",
                          entry.rank
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 overflow-hidden",
                        style: {
                          background: entry.isCurrentUser ? "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.3), oklch(0.68 0.21 188 / 0.3))" : "rgba(124,77,255,0.12)",
                          border: `1px solid ${entry.isCurrentUser ? "oklch(0.62 0.22 270 / 0.4)" : "rgba(124,77,255,0.15)"}`,
                          color: entry.isCurrentUser ? "oklch(0.62 0.22 270)" : "oklch(0.65 0.008 264)"
                        },
                        children: entry.avatarUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: entry.avatarUrl,
                            alt: entry.username,
                            className: "w-full h-full object-cover"
                          }
                        ) : entry.username.charAt(0).toUpperCase()
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium font-display text-foreground truncate", children: entry.username }),
                        entry.isCurrentUser && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-[9px] px-1.5 py-0.5 rounded-full font-bold flex-shrink-0",
                            style: {
                              background: "oklch(0.62 0.22 270 / 0.2)",
                              color: "oklch(0.62 0.22 270)"
                            },
                            children: "YOU"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground font-body", children: [
                        "Lv ",
                        entry.level
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 flex-shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Flame,
                        {
                          className: "w-3.5 h-3.5",
                          style: { color: "oklch(0.65 0.19 45)" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                        entry.streak,
                        "d"
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "text-xs font-bold font-display px-2.5 py-1 rounded-full flex-shrink-0",
                        style: {
                          background: entry.isCurrentUser ? "oklch(0.62 0.22 270 / 0.2)" : "rgba(124,77,255,0.08)",
                          color: entry.isCurrentUser ? "oklch(0.62 0.22 270)" : "oklch(0.62 0.22 270 / 0.7)",
                          border: `1px solid ${entry.isCurrentUser ? "oklch(0.62 0.22 270 / 0.3)" : "transparent"}`
                        },
                        children: [
                          entry.weeklyXp,
                          " XP"
                        ]
                      }
                    )
                  ]
                }
              )
            },
            entry.userId
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 1.1 },
              className: "text-center text-xs text-muted-foreground font-body pb-2",
              children: "🛡️ Anonymous ranking — no personal info shown"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
      ]
    }
  );
}
export {
  LeaderboardPage as default
};
