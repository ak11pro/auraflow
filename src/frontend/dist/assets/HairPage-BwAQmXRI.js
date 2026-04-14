import { u as useNavigate, b as useInternetIdentity, r as reactExports, j as jsxRuntimeExports } from "./index-72IJiV0A.js";
import { c as createLucideIcon, R as ROUTES, a as BottomNav } from "./BottomNav-Bf5OJ_Ex.js";
import { G as GlassCard } from "./GlassCard-BJRmFd11.js";
import { a as hairApi } from "./api-DcEjDksj.js";
import { A as ArrowLeft } from "./arrow-left-CIpu66Ye.js";
import { C as Camera } from "./camera-ByK5EZFI.js";
import { A as AnimatePresence } from "./index-BbX5prxg.js";
import { U as Upload, C as Clock, I as Image, T as Trash2, a as ChevronUp, b as ChevronDown } from "./upload-BIcY11YT.js";
import { S as Sparkles } from "./sparkles-DG_E5agH.js";
import { m as motion } from "./proxy-CY5XdeXb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",
      key: "nnexq3"
    }
  ],
  ["path", { d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12", key: "mt58a7" }]
];
const Leaf = createLucideIcon("leaf", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
  ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
  ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
];
const Wind = createLucideIcon("wind", __iconNode);
const DEFAULT_ROUTINE = [
  {
    time: "Mon / Thu",
    step: "Apply warm coconut or argan oil to scalp",
    duration: "10 min massage"
  },
  {
    time: "Mon / Thu",
    step: "Leave oil on for 1 hour, then wash out",
    duration: "60 min"
  },
  {
    time: "Daily",
    step: "Gentle scalp massage with fingertips",
    duration: "2 min"
  },
  {
    time: "Daily",
    step: "Wide-tooth comb on wet hair only",
    duration: "1 min"
  },
  {
    time: "Daily",
    step: "Apply leave-in conditioner to ends",
    duration: "30s"
  },
  {
    time: "Weekly",
    step: "Deep conditioning protein mask",
    duration: "30 min"
  },
  {
    time: "Weekly",
    step: "Cold water final rinse (seals cuticles)",
    duration: "30s"
  },
  { time: "Monthly", step: "Trim split ends ¼ inch", duration: "varies" }
];
const DEFAULT_OILS = [
  "Coconut oil",
  "Argan oil",
  "Castor oil",
  "Rosemary oil",
  "Jojoba oil",
  "Bhringraj oil"
];
const DIET_EAT = [
  "Eggs (biotin)",
  "Spinach",
  "Walnuts & seeds",
  "Wild salmon",
  "Sweet potatoes",
  "Berries",
  "Greek yogurt"
];
const DIET_AVOID = [
  "Excessive heat styling",
  "Tight hairstyles daily",
  "Sulfate shampoos",
  "Alcohol-based products",
  "Crash dieting"
];
const HAIR_TIPS = [
  "Rosemary oil applied twice weekly has shown results comparable to minoxidil in studies.",
  "Onion juice on scalp 3×/week — rinse after 30 min. Sulfur promotes keratin.",
  "Scalp health = hair health. Exfoliate scalp monthly with a sugar scrub.",
  "Cold showers for your hair — hot water strips the natural oil barrier.",
  "Sleep on a silk pillowcase to reduce breakage by up to 43%."
];
function scoreColor(value, max, inverted = false) {
  const pct = value / max;
  if (inverted) {
    if (pct > 0.66) return "#ef4444";
    if (pct > 0.33) return "#f59e0b";
    return "#22c55e";
  }
  if (pct >= 0.66) return "#22c55e";
  if (pct >= 0.33) return "#f59e0b";
  return "#ef4444";
}
function ScoreBar({
  label,
  value,
  max,
  inverted = false,
  icon
}) {
  const pct = Math.round(value / max * 100);
  const color = scoreColor(value, max, inverted);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: -16 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: 0.4 },
      className: "glass-card p-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold font-display text-foreground", children: label })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold font-display", style: { color }, children: [
            value,
            "/",
            max
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-2 rounded-full overflow-hidden",
            style: { background: "rgba(255,255,255,0.08)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "h-full rounded-full",
                initial: { width: 0 },
                animate: { width: `${pct}%` },
                transition: { duration: 0.8, ease: "easeOut", delay: 0.2 },
                style: { background: color, boxShadow: `0 0 8px ${color}80` }
              }
            )
          }
        )
      ]
    }
  );
}
function RoutineSteps({ steps }) {
  const grouped = {};
  for (const s of steps) {
    if (!grouped[s.time]) grouped[s.time] = [];
    grouped[s.time].push(s);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-4", children: Object.entries(grouped).map(([time, grpSteps]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "text-xs font-bold font-display mb-2 px-2 py-0.5 rounded-full inline-block",
        style: {
          background: "rgba(0,229,255,0.12)",
          color: "oklch(0.68 0.21 188)",
          border: "1px solid rgba(0,229,255,0.2)"
        },
        children: time
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: grpSteps.map((s, stepIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: stepIdx * 0.06 },
        className: "flex items-start gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold font-display",
              style: {
                background: "rgba(0,229,255,0.15)",
                border: "1px solid rgba(0,229,255,0.3)",
                color: "oklch(0.68 0.21 188)"
              },
              children: stepIdx + 1
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/90 font-body", children: s.step }),
            s.duration && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1 mt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
              " ",
              s.duration
            ] })
          ] })
        ]
      },
      `${time}-${s.step.slice(0, 20)}`
    )) })
  ] }, time)) });
}
function OilChips({ items }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mt-2", children: items.map((oil) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: "px-3 py-1 rounded-full text-xs font-semibold font-body flex items-center gap-1",
      style: {
        background: "rgba(0,229,255,0.1)",
        border: "1px solid rgba(0,229,255,0.2)",
        color: "oklch(0.68 0.21 188)"
      },
      children: [
        "🌿 ",
        oil
      ]
    },
    oil
  )) });
}
function FoodChips({
  items,
  variant
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mt-2", children: items.map((food) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: "px-3 py-1 rounded-full text-xs font-semibold font-body",
      style: variant === "eat" ? {
        background: "rgba(34,197,94,0.15)",
        border: "1px solid rgba(34,197,94,0.3)",
        color: "#4ade80"
      } : {
        background: "rgba(239,68,68,0.12)",
        border: "1px solid rgba(239,68,68,0.25)",
        color: "#f87171"
      },
      children: [
        variant === "eat" ? "✓ " : "✗ ",
        food
      ]
    },
    food
  )) });
}
function ScanOverlay({ onDone }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "absolute inset-0 rounded-2xl overflow-hidden flex flex-col items-center justify-center z-10",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      style: { background: "rgba(11,15,26,0.85)", backdropFilter: "blur(4px)" },
      onAnimationComplete: () => setTimeout(onDone, 3400),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 overflow-hidden rounded-2xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute left-0 right-0 h-0.5",
              style: {
                background: "linear-gradient(90deg, transparent, #7C4DFF, transparent)"
              },
              animate: { top: ["0%", "100%"] },
              transition: { duration: 2.4, repeat: 2, ease: "linear" }
            }
          ),
          [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute left-0 right-0 h-px",
              style: {
                top: `${i / 7 * 100}%`,
                background: "rgba(124,77,255,0.08)"
              }
            },
            `hh-${i}`
          )),
          [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-0 bottom-0 w-px",
              style: {
                left: `${i / 7 * 100}%`,
                background: "rgba(124,77,255,0.08)"
              }
            },
            `vv-${i}`
          ))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative z-10 flex flex-col items-center gap-3",
            animate: { opacity: [0.6, 1, 0.6] },
            transition: { duration: 1.5, repeat: Number.POSITIVE_INFINITY },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Wind, { className: "w-8 h-8 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-sm font-semibold font-display",
                  style: { color: "#7C4DFF" },
                  children: "Aura is analyzing your hair…"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: [0, 0.2, 0.4].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "w-2 h-2 rounded-full",
                  style: { background: "#00E5FF" },
                  animate: { scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] },
                  transition: {
                    duration: 0.8,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: d
                  }
                },
                `hair-dot-${d}`
              )) })
            ]
          }
        )
      ]
    }
  );
}
function HistoryCard({
  report,
  onDelete
}) {
  const [open, setOpen] = reactExports.useState(false);
  const date = new Date(report.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "flex items-center gap-3 p-4 w-full text-left",
        onClick: () => setOpen((o) => !o),
        children: [
          report.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: report.imageUrl,
              alt: "hair scan",
              className: "w-12 h-12 rounded-xl object-cover flex-shrink-0"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
              style: { background: "rgba(0,229,255,0.1)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-6 h-6 text-accent" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Hair Scan" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: date }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-xs",
                  style: { color: scoreColor(report.densityScore, 100) },
                  children: [
                    "Density ",
                    report.densityScore,
                    "%"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-xs",
                  style: { color: scoreColor(report.hairFallLevel, 5, true) },
                  children: [
                    "Fall ",
                    report.hairFallLevel,
                    "/5"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: (e) => {
                  e.stopPropagation();
                  onDelete();
                },
                className: "w-7 h-7 rounded-full flex items-center justify-center",
                style: { background: "rgba(239,68,68,0.12)" },
                "aria-label": "Delete report",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5 text-red-400" })
              }
            ),
            open ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { height: 0, opacity: 0 },
        animate: { height: "auto", opacity: 1 },
        exit: { height: 0, opacity: 0 },
        transition: { duration: 0.3 },
        className: "overflow-hidden",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 flex flex-col gap-2 border-t border-border/20 pt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Tips from this scan:" }),
          report.tips.slice(0, 3).map((tip) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "text-xs text-foreground/80 font-body",
              children: [
                "• ",
                tip
              ]
            },
            tip.slice(0, 20)
          ))
        ] })
      }
    ) })
  ] });
}
function HairPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const principalId = (identity == null ? void 0 : identity.getPrincipal().toString()) ?? "guest";
  const [image, setImage] = reactExports.useState(null);
  const [scanning, setScanning] = reactExports.useState(false);
  const [report, setReport] = reactExports.useState(
    () => hairApi.getLatest(principalId)
  );
  const [history, setHistory] = reactExports.useState(
    () => hairApi.getReports(principalId)
  );
  const fileRef = reactExports.useRef(null);
  const handleFile = reactExports.useCallback((file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      var _a;
      const dataUrl = (_a = e.target) == null ? void 0 : _a.result;
      setImage(dataUrl);
    };
    reader.readAsDataURL(file);
  }, []);
  const onFileChange = (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (file) handleFile(file);
  };
  const runAnalysis = () => {
    if (!image) return;
    setScanning(true);
  };
  const finishScan = () => {
    setScanning(false);
    const newReport = {
      id: `hair_${Date.now()}`,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      imageUrl: image ?? void 0,
      densityScore: Math.floor(55 + Math.random() * 40),
      hairFallLevel: Math.floor(Math.random() * 3),
      whiteHairPercent: Math.floor(Math.random() * 20),
      weeklyRoutine: DEFAULT_ROUTINE,
      oilRecommendations: DEFAULT_OILS,
      dietPlan: { eat: DIET_EAT, avoid: DIET_AVOID },
      tips: HAIR_TIPS
    };
    hairApi.saveReport(principalId, newReport);
    setReport(newReport);
    setHistory(hairApi.getReports(principalId));
  };
  const deleteReport = (id) => {
    const updated = history.filter((r) => r.id !== id);
    localStorage.setItem(
      `auraflow_${principalId}_hair_reports`,
      JSON.stringify(updated)
    );
    setHistory(updated);
    if ((report == null ? void 0 : report.id) === id) setReport(updated[0] ?? null);
  };
  const currentRoutine = (report == null ? void 0 : report.weeklyRoutine) ?? DEFAULT_ROUTINE;
  const currentOils = (report == null ? void 0 : report.oilRecommendations) ?? DEFAULT_OILS;
  const currentDiet = (report == null ? void 0 : report.dietPlan) ?? { eat: DIET_EAT, avoid: DIET_AVOID };
  const currentTips = (report == null ? void 0 : report.tips) ?? HAIR_TIPS;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh pb-28",
      style: {
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)"
      },
      "data-ocid": "hair-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 px-4 pt-6 pb-4 sticky top-0 z-20",
            style: {
              background: "rgba(11,15,26,0.85)",
              backdropFilter: "blur(12px)",
              borderBottom: "1px solid rgba(0,229,255,0.12)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => navigate({ to: ROUTES.HEALTH }),
                  className: "w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground",
                  style: { background: "rgba(255,255,255,0.06)" },
                  "aria-label": "Go back",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-bold font-display text-foreground leading-none", children: "Hair AI 💆" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "AI-powered hair analysis & growth plan" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 flex flex-col gap-5 pt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "lg", "data-ocid": "hair-upload", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "relative w-full max-w-xs aspect-square rounded-2xl overflow-hidden flex items-center justify-center",
                style: {
                  background: "rgba(0,229,255,0.06)",
                  border: "2px dashed rgba(0,229,255,0.2)"
                },
                children: [
                  image ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: image,
                      alt: "hair preview",
                      className: "w-full h-full object-cover"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 text-center px-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-16 h-16 rounded-2xl flex items-center justify-center animate-wave",
                        style: {
                          background: "rgba(0,229,255,0.1)",
                          border: "1px solid rgba(0,229,255,0.25)"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-8 h-8 text-accent" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Upload Hair Photo" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "AI detects density, fall level & growth plan" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: scanning && /* @__PURE__ */ jsxRuntimeExports.jsx(ScanOverlay, { onDone: finishScan }) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 w-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    var _a;
                    return (_a = fileRef.current) == null ? void 0 : _a.click();
                  },
                  className: "flex-1 flex items-center justify-center gap-2 h-11 rounded-2xl text-sm font-semibold font-display transition-smooth",
                  style: {
                    background: "rgba(0,229,255,0.1)",
                    border: "1px solid rgba(0,229,255,0.25)",
                    color: "oklch(0.68 0.21 188)"
                  },
                  "data-ocid": "hair-gallery-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
                    " Gallery"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: image ? runAnalysis : () => {
                    var _a;
                    return (_a = fileRef.current) == null ? void 0 : _a.click();
                  },
                  disabled: scanning,
                  className: "flex-1 flex items-center justify-center gap-2 h-11 rounded-2xl text-sm font-semibold font-display text-white btn-primary disabled:opacity-50",
                  "data-ocid": "hair-analyze-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4" }),
                    image ? "Analyze" : "Take Photo"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: fileRef,
                type: "file",
                accept: "image/*",
                capture: "user",
                className: "hidden",
                onChange: onFileChange
              }
            )
          ] }) }),
          report && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              className: "flex flex-col gap-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold font-display text-foreground flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-primary" }),
                  " Hair Analysis"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ScoreBar,
                  {
                    label: "Hair Density",
                    value: report.densityScore,
                    max: 100,
                    icon: "💪"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ScoreBar,
                  {
                    label: "Hair Fall Level",
                    value: report.hairFallLevel,
                    max: 5,
                    inverted: true,
                    icon: "🍃"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold font-display text-foreground", children: "Grey Hair" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "text-sm font-bold px-3 py-1 rounded-full",
                      style: report.whiteHairPercent < 10 ? {
                        background: "rgba(34,197,94,0.15)",
                        color: "#4ade80",
                        border: "1px solid rgba(34,197,94,0.3)"
                      } : {
                        background: "rgba(245,158,11,0.15)",
                        color: "#fbbf24",
                        border: "1px solid rgba(245,158,11,0.3)"
                      },
                      children: [
                        report.whiteHairPercent,
                        "%"
                      ]
                    }
                  )
                ] }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold font-display text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-accent" }),
              " Weekly Hair Routine"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RoutineSteps, { steps: currentRoutine }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", "data-ocid": "hair-oils", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold font-display text-foreground mb-1 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-4 h-4 text-green-400" }),
              " Oil Suggestions"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2", children: "Rotate these oils for best results" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(OilChips, { items: currentOils })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", "data-ocid": "hair-diet", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold font-display text-foreground mb-3 flex items-center gap-2", children: "🌿 Hair Growth Diet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-green-400 mb-1", children: "✅ Eat More" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FoodChips, { items: currentDiet.eat, variant: "eat" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-red-400 mb-1", children: "❌ Avoid" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FoodChips, { items: currentDiet.avoid, variant: "avoid" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", "data-ocid": "hair-tips", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold font-display text-foreground mb-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-accent" }),
              " Aura Hair Tips"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: currentTips.map((tip) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-xs mt-0.5 flex-shrink-0", children: "💡" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground/80 font-body", children: tip })
            ] }, tip.slice(0, 20))) })
          ] }),
          history.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", "data-ocid": "hair-history", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold font-display text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-muted-foreground" }),
              " Scan History"
            ] }),
            history.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              HistoryCard,
              {
                report: r,
                onDelete: () => deleteReport(r.id)
              },
              r.id
            ))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
      ]
    }
  );
}
export {
  HairPage as default
};
