import { u as useNavigate, b as useInternetIdentity, f as useQueryClient, r as reactExports, g as useQuery, h as useMutation, j as jsxRuntimeExports } from "./index-72IJiV0A.js";
import { c as createLucideIcon, R as ROUTES, W as WATER_QUICK_OPTIONS, a as BottomNav } from "./BottomNav-Bf5OJ_Ex.js";
import { G as GlassCard } from "./GlassCard-BJRmFd11.js";
import { w as waterApi } from "./api-DcEjDksj.js";
import { A as ArrowLeft } from "./arrow-left-CIpu66Ye.js";
import { D as Droplets } from "./droplets-B80Td97V.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
      key: "1gvzjb"
    }
  ],
  ["path", { d: "M9 18h6", key: "x1upvd" }],
  ["path", { d: "M10 22h4", key: "ceow96" }]
];
const Lightbulb = createLucideIcon("lightbulb", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
];
const Target = createLucideIcon("target", __iconNode);
const AI_TIPS = [
  "Drinking water first thing in the morning kick-starts your metabolism by up to 25%. Try 500ml before breakfast. 💧",
  "Mild dehydration (1–2%) reduces cognitive performance and energy. Your brain is 75% water! 🧠",
  "Cold water burns slightly more calories as your body warms it — a bonus hydration benefit! ❄️",
  "Sipping water before each meal reduces calorie intake by helping you feel fuller faster. 🍽️",
  "Staying hydrated is the most powerful anti-aging skin habit you can build daily. ✨",
  "Muscles are 75% water — hydration increases strength, endurance, and recovery speed. 💪"
];
function WaterPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const qc = useQueryClient();
  const principalId = (identity == null ? void 0 : identity.getPrincipal().toString()) ?? "guest";
  const [customAmount, setCustomAmount] = reactExports.useState("");
  const [ripple, setRipple] = reactExports.useState(false);
  const rippleTimer = reactExports.useRef(null);
  const todayTip = AI_TIPS[(/* @__PURE__ */ new Date()).getDay() % AI_TIPS.length];
  const { data: log } = useQuery({
    queryKey: ["water", principalId],
    queryFn: () => waterApi.getToday(principalId),
    initialData: { date: "", entries: [], totalMl: 0, goalMl: 2500 }
  });
  const { mutate: addWater } = useMutation({
    mutationFn: (ml) => Promise.resolve(waterApi.addEntry(principalId, ml)),
    onSuccess: (updated) => qc.setQueryData(["water", principalId], updated)
  });
  const handleAdd = reactExports.useCallback(
    (ml) => {
      addWater(ml);
      setRipple(true);
      if (rippleTimer.current) clearTimeout(rippleTimer.current);
      rippleTimer.current = setTimeout(() => setRipple(false), 700);
    },
    [addWater]
  );
  reactExports.useEffect(
    () => () => {
      if (rippleTimer.current) clearTimeout(rippleTimer.current);
    },
    []
  );
  const pct = Math.min(100, Math.round(log.totalMl / log.goalMl * 100));
  const glasses = Math.floor(log.totalMl / 250);
  const goalGlasses = Math.ceil(log.goalMl / 250);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh pb-24",
      style: {
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)"
      },
      "data-ocid": "water-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 pt-safe pt-6 pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: ROUTES.HEALTH }),
              className: "w-8 h-8 rounded-full flex items-center justify-center transition-smooth active:scale-90",
              style: { background: "rgba(255,255,255,0.06)" },
              "aria-label": "Go back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 text-muted-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold font-display text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Droplets,
              {
                className: "w-5 h-5 animate-pulse-glow",
                style: { color: "oklch(0.68 0.21 188)" }
              }
            ),
            "Hydration"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 flex flex-col gap-5 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center gap-3",
              "data-ocid": "water-glass-visual",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1 text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-4xl font-bold font-display text-foreground", children: [
                    pct,
                    "%"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: "of daily goal" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "relative w-44 h-64 rounded-3xl overflow-hidden",
                    style: {
                      background: "rgba(0,229,255,0.04)",
                      border: "2px solid rgba(0,229,255,0.25)",
                      boxShadow: pct > 0 ? "0 0 30px rgba(0,229,255,0.15)" : "none"
                    },
                    "data-ocid": "water-glass",
                    children: [
                      ripple && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "absolute inset-0 z-20 pointer-events-none",
                          style: {
                            background: "radial-gradient(circle at 50% 50%, rgba(0,229,255,0.35) 0%, transparent 70%)",
                            animation: "scale-in 0.6s ease-out forwards"
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "absolute bottom-0 left-0 right-0",
                          style: {
                            height: `${pct}%`,
                            background: "linear-gradient(180deg, rgba(0,229,255,0.35) 0%, rgba(0,150,255,0.55) 100%)",
                            boxShadow: "0 -6px 24px rgba(0,229,255,0.25)",
                            transition: "height 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "absolute -top-4 left-0 right-0 h-8",
                                style: {
                                  background: "rgba(0,229,255,0.4)",
                                  borderRadius: "50%",
                                  animation: "wave 2s ease-in-out infinite"
                                }
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "absolute -top-3 left-0 right-0 h-5",
                                style: {
                                  background: "rgba(100,210,255,0.25)",
                                  borderRadius: "50%",
                                  animation: "wave 2.5s ease-in-out infinite reverse"
                                }
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "absolute top-4 left-4 w-2 h-16 rounded-full pointer-events-none opacity-20",
                          style: { background: "rgba(255,255,255,0.5)" }
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: Array.from({ length: goalGlasses }, (_, i) => i).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-5 h-5 rounded-full flex items-center justify-center transition-all duration-500",
                    style: i < glasses ? {
                      background: "linear-gradient(135deg, rgba(0,229,255,0.8), rgba(0,150,255,0.8))",
                      boxShadow: "0 0 6px rgba(0,229,255,0.5)"
                    } : { background: "rgba(255,255,255,0.08)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Droplets,
                      {
                        className: "w-2.5 h-2.5",
                        style: {
                          color: i < glasses ? "white" : "rgba(255,255,255,0.15)"
                        }
                      }
                    )
                  },
                  i
                )) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", className: "w-full", "data-ocid": "water-progress", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Target,
                  {
                    className: "w-4 h-4",
                    style: { color: "oklch(0.68 0.21 188)" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold font-display text-foreground", children: "Daily Goal" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-sm font-bold font-display",
                  style: { color: "oklch(0.68 0.21 188)" },
                  children: [
                    glasses,
                    " / ",
                    goalGlasses,
                    " glasses"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-full h-3 rounded-full overflow-hidden",
                style: { background: "rgba(0,229,255,0.08)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-full rounded-full",
                    style: {
                      width: `${pct}%`,
                      background: "linear-gradient(90deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                      boxShadow: "0 0 12px rgba(0,229,255,0.5)",
                      transition: "width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)"
                    }
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                (log.totalMl / 1e3).toFixed(2),
                "L consumed"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                (log.goalMl / 1e3).toFixed(1),
                "L goal"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", className: "w-full", "data-ocid": "water-quick-add", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground mb-3", children: "Quick Add" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2 mb-3", children: WATER_QUICK_OPTIONS.map((ml) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => handleAdd(ml),
                className: "py-3 rounded-2xl text-sm font-bold font-display transition-all active:scale-90 hover:scale-105",
                style: {
                  background: "rgba(0,229,255,0.08)",
                  border: "1px solid rgba(0,229,255,0.2)",
                  color: "oklch(0.68 0.21 188)"
                },
                "data-ocid": `add-water-${ml}`,
                children: [
                  "+",
                  ml,
                  "ml"
                ]
              },
              ml
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "number",
                  value: customAmount,
                  onChange: (e) => setCustomAmount(e.target.value),
                  placeholder: "Custom (ml)…",
                  className: "flex-1 px-4 py-2.5 rounded-2xl text-sm text-foreground font-body outline-none",
                  style: {
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(0,229,255,0.15)"
                  },
                  "aria-label": "Custom water amount in ml",
                  "data-ocid": "water-custom-input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    const ml = Number(customAmount);
                    if (ml > 0) {
                      handleAdd(ml);
                      setCustomAmount("");
                    }
                  },
                  className: "w-12 h-12 rounded-2xl flex items-center justify-center transition-all active:scale-90",
                  style: {
                    background: "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                    boxShadow: "0 0 16px oklch(0.62 0.22 270 / 0.3)"
                  },
                  "aria-label": "Add custom water amount",
                  "data-ocid": "add-custom-water",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-5 h-5 text-white" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "md", className: "w-full", "data-ocid": "water-ai-tip", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 animate-pulse-glow",
                style: { background: "rgba(0,229,255,0.12)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Lightbulb,
                  {
                    className: "w-4 h-4",
                    style: { color: "oklch(0.68 0.21 188)" }
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs font-semibold font-display mb-1",
                  style: { color: "oklch(0.68 0.21 188)" },
                  children: "AI Hydration Tip"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/80 font-body leading-relaxed", children: todayTip })
            ] })
          ] }) }),
          log.entries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", className: "w-full", "data-ocid": "water-log", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground mb-3", children: "Today's Log" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2 max-h-52 overflow-y-auto scrollbar-none", children: [...log.entries].reverse().map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between py-1 border-b",
                style: { borderColor: "rgba(255,255,255,0.05)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-6 h-6 rounded-full flex items-center justify-center",
                        style: { background: "rgba(0,229,255,0.1)" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Droplets,
                          {
                            className: "w-3 h-3",
                            style: { color: "oklch(0.68 0.21 188)" }
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground font-body", children: new Date(entry.time).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit"
                    }) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "text-sm font-bold font-display",
                      style: { color: "oklch(0.68 0.21 188)" },
                      children: [
                        "+",
                        entry.amountMl,
                        "ml"
                      ]
                    }
                  )
                ]
              },
              `log-${i}-${entry.time}`
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex justify-between mt-3 pt-2",
                style: { borderTop: "1px solid rgba(255,255,255,0.05)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    log.entries.length,
                    " entries today"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "text-xs font-bold font-display",
                      style: { color: "oklch(0.68 0.21 188)" },
                      children: [
                        "Total: ",
                        log.totalMl,
                        "ml"
                      ]
                    }
                  )
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
      ]
    }
  );
}
export {
  WaterPage as default
};
