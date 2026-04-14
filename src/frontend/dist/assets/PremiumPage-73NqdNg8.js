import { u as useNavigate, d as useGetProfile, r as reactExports, j as jsxRuntimeExports } from "./index-72IJiV0A.js";
import { toast as ue } from "./index-D0XIDZDC.js";
import { c as createLucideIcon, R as ROUTES, P as PREMIUM_PRICE_MONTHLY, X as XP_PREMIUM_UNLOCK_COST, a as BottomNav, T as TRIAL_DURATION_DAYS } from "./BottomNav-Bf5OJ_Ex.js";
import { G as GlassCard } from "./GlassCard-BJRmFd11.js";
import { a as useTotalXp } from "./useXP-JaA3v6yD.js";
import { A as ArrowLeft } from "./arrow-left-CIpu66Ye.js";
import { m as motion } from "./proxy-CY5XdeXb.js";
import { S as Sparkles } from "./sparkles-DG_E5agH.js";
import { L as Lock } from "./lock-COvUsu3m.js";
import { S as Star } from "./star-BmwN7_gt.js";
import { Z as Zap } from "./zap-S60-226R.js";
import "./date-C_C6dkOA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$1);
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
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Crown = createLucideIcon("crown", __iconNode);
const PREMIUM_FEATURES = [
  {
    emoji: "🤖",
    label: "Unlimited AI Suggestions",
    desc: "Personalized skin, hair & fitness AI",
    locked: false
  },
  {
    emoji: "📊",
    label: "Advanced Analytics",
    desc: "Deep health insights & progress charts",
    locked: false
  },
  {
    emoji: "🧘",
    label: "Premium Meditation Library",
    desc: "100+ guided sessions with voice AI",
    locked: true
  },
  {
    emoji: "💪",
    label: "Advanced Fitness Plans",
    desc: "AI-tailored workouts for your goals",
    locked: false
  },
  {
    emoji: "🎮",
    label: "All Mini Games Unlocked",
    desc: "Eye, ear, breathing & grip training",
    locked: false
  },
  {
    emoji: "🏆",
    label: "Priority Leaderboard",
    desc: "Special badges & exclusive profile frames",
    locked: true
  },
  {
    emoji: "📸",
    label: "Photo AI Analysis",
    desc: "Unlimited skin & hair photo scans",
    locked: false
  },
  {
    emoji: "🔔",
    label: "Priority Support",
    desc: "Fast responses, dedicated wellness advisor",
    locked: true
  }
];
function getTrialInfo(trialStartDate) {
  if (!trialStartDate)
    return {
      daysRemaining: TRIAL_DURATION_DAYS,
      isExpired: false,
      isActive: false
    };
  const start = new Date(trialStartDate).getTime();
  const elapsed = Math.floor((Date.now() - start) / (1e3 * 60 * 60 * 24));
  const remaining = Math.max(0, TRIAL_DURATION_DAYS - elapsed);
  return {
    daysRemaining: remaining,
    isExpired: remaining === 0,
    isActive: remaining > 0
  };
}
function PremiumPage() {
  const navigate = useNavigate();
  const totalXp = useTotalXp();
  const { data: profile } = useGetProfile();
  const canUnlockWithXp = totalXp >= XP_PREMIUM_UNLOCK_COST;
  const { daysRemaining, isExpired, isActive } = getTrialInfo(
    profile == null ? void 0 : profile.trialStartDate
  );
  const [unlocking, setUnlocking] = reactExports.useState(false);
  function handleSubscribe() {
    ue.success("Trial activated! Enjoy 30 days free ✨");
  }
  function handleXpUnlock() {
    if (!canUnlockWithXp) {
      ue.error(`Need ${XP_PREMIUM_UNLOCK_COST - totalXp} more XP to unlock`);
      return;
    }
    setUnlocking(true);
    setTimeout(() => {
      setUnlocking(false);
      ue.success("Premium unlocked with XP for 1 week! 🎉");
    }, 1500);
  }
  const isPremium = profile == null ? void 0 : profile.isPremium;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh pb-24",
      style: {
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)"
      },
      "data-ocid": "premium-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 pt-safe pt-6 pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: ROUTES.PROFILE }),
              className: "w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90",
              style: { background: "rgba(255,255,255,0.06)" },
              "aria-label": "Go back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 text-muted-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold font-display text-foreground flex items-center gap-2", children: [
            "Premium",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Crown,
              {
                className: "w-5 h-5 animate-streak-pulse",
                style: { color: "oklch(0.72 0.16 60)" }
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 flex flex-col gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              className: "relative overflow-hidden rounded-3xl p-6",
              style: {
                background: "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.3) 0%, oklch(0.68 0.21 188 / 0.2) 100%)",
                border: "1px solid oklch(0.62 0.22 270 / 0.4)",
                boxShadow: "0 0 40px oklch(0.62 0.22 270 / 0.2)"
              },
              "data-ocid": "premium-hero",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute -top-10 -right-10 w-36 h-36 rounded-full animate-pulse-glow pointer-events-none",
                    style: {
                      background: "radial-gradient(circle, rgba(0,229,255,0.2) 0%, transparent 70%)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute -bottom-10 -left-10 w-28 h-28 rounded-full animate-breathing pointer-events-none",
                    style: {
                      background: "radial-gradient(circle, rgba(124,77,255,0.2) 0%, transparent 70%)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 text-center", children: isPremium ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-5xl animate-streak-pulse",
                      style: { display: "inline-block" },
                      children: "👑"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-display text-foreground mt-2 mb-1", children: "You're Premium!" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: "Full AI access is unlocked. Keep transforming." })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-4xl mb-3 animate-streak-pulse",
                      style: { display: "inline-block" },
                      children: "💎"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-display text-foreground mb-1", children: "Unlock Your Full Potential ✨" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: "Transform your health with AI-powered guidance" }),
                  isActive && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium",
                      style: {
                        background: "rgba(0,229,255,0.1)",
                        color: "oklch(0.68 0.21 188)",
                        border: "1px solid rgba(0,229,255,0.25)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5" }),
                        daysRemaining,
                        " days of free trial remaining"
                      ]
                    }
                  ),
                  isExpired && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium",
                      style: {
                        background: "rgba(255,80,80,0.1)",
                        color: "rgba(255,120,120,1)",
                        border: "1px solid rgba(255,80,80,0.2)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3.5 h-3.5" }),
                        "Trial expired — upgrade to continue"
                      ]
                    }
                  )
                ] }) })
              ]
            }
          ),
          !isPremium && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.1 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "lg", "data-ocid": "premium-pricing", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline justify-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-4xl font-bold font-display text-foreground", children: [
                      "₹",
                      PREMIUM_PRICE_MONTHLY
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg text-muted-foreground", children: "/month" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 font-body", children: "30-day free trial • Cancel anytime" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.button,
                  {
                    type: "button",
                    onClick: handleSubscribe,
                    className: "btn-primary w-full flex items-center justify-center gap-2 animate-pulse-glow",
                    whileTap: { scale: 0.96 },
                    "data-ocid": "premium-subscribe-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4" }),
                      "Start Free Trial ✨"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/40" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body", children: "or unlock with XP" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/40" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs font-body", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                      "Your XP:",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: totalXp })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                      "Required:",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: { color: "oklch(0.62 0.22 270)" },
                          className: "font-semibold",
                          children: XP_PREMIUM_UNLOCK_COST
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-full h-2 rounded-full overflow-hidden",
                      style: { background: "rgba(255,255,255,0.08)" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          initial: { width: 0 },
                          animate: {
                            width: `${Math.min(100, totalXp / XP_PREMIUM_UNLOCK_COST * 100)}%`
                          },
                          transition: { duration: 1, delay: 0.3 },
                          className: "h-full rounded-full",
                          style: {
                            background: canUnlockWithXp ? "linear-gradient(90deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))" : "oklch(0.62 0.22 270 / 0.5)"
                          }
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      disabled: !canUnlockWithXp || unlocking,
                      onClick: handleXpUnlock,
                      className: "w-full py-3 rounded-2xl flex items-center justify-center gap-2 transition-all disabled:opacity-40 active:scale-95",
                      style: {
                        background: canUnlockWithXp ? "rgba(0,229,255,0.1)" : "rgba(255,255,255,0.04)",
                        border: `1px solid ${canUnlockWithXp ? "rgba(0,229,255,0.3)" : "rgba(255,255,255,0.1)"}`,
                        color: canUnlockWithXp ? "oklch(0.68 0.21 188)" : "rgba(255,255,255,0.4)"
                      },
                      "data-ocid": "premium-xp-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium font-display", children: unlocking ? "Unlocking…" : `Unlock with ${XP_PREMIUM_UNLOCK_COST} XP (1 week)` })
                      ]
                    }
                  ),
                  !canUnlockWithXp && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-center text-muted-foreground font-body", children: [
                    "Earn ",
                    XP_PREMIUM_UNLOCK_COST - totalXp,
                    " more XP by completing daily tasks"
                  ] })
                ] })
              ] }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold font-display text-muted-foreground uppercase tracking-wider mt-1", children: "Everything Included" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: PREMIUM_FEATURES.map(({ emoji, label, desc, locked }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, x: -16 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: 0.15 + i * 0.05 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                GlassCard,
                {
                  padding: "sm",
                  "data-ocid": `premium-feature-${label.toLowerCase().replace(/\s/g, "-")}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-xl animate-pulse-glow flex-shrink-0",
                        style: { display: "inline-block" },
                        children: emoji
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: desc })
                    ] }),
                    locked && !isPremium ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3.5 h-3.5 text-muted-foreground/50 flex-shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Check,
                      {
                        className: "w-4 h-4 flex-shrink-0",
                        style: { color: "oklch(0.68 0.21 150)" }
                      }
                    )
                  ] })
                }
              )
            },
            label
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 0.8 },
              className: "flex items-center justify-center gap-4 py-2",
              children: ["🔒 Secure", "🔄 Cancel anytime", "💯 No hidden fees"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-[10px] text-muted-foreground font-body",
                  children: t
                },
                t
              ))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
      ]
    }
  );
}
export {
  PremiumPage as default
};
