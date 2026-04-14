import { u as useNavigate, b as useInternetIdentity, r as reactExports, j as jsxRuntimeExports, e as cn } from "./index-72IJiV0A.js";
import { c as createLucideIcon, R as ROUTES, a as BottomNav } from "./BottomNav-Bf5OJ_Ex.js";
import { G as GlassCard } from "./GlassCard-BJRmFd11.js";
import { s as skinApi } from "./api-DcEjDksj.js";
import { A as ArrowLeft } from "./arrow-left-CIpu66Ye.js";
import { C as Camera } from "./camera-ByK5EZFI.js";
import { A as AnimatePresence } from "./index-BbX5prxg.js";
import { U as Upload, C as Clock, I as Image, T as Trash2, a as ChevronUp, b as ChevronDown } from "./upload-BIcY11YT.js";
import { S as Sparkles } from "./sparkles-DG_E5agH.js";
import { m as motion } from "./proxy-CY5XdeXb.js";
import { D as Droplets } from "./droplets-B80Td97V.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
];
const Sun = createLucideIcon("sun", __iconNode);
const DEFAULT_MORNING = [
  {
    time: "Step 1",
    step: "Cleanse with gentle foam face wash",
    duration: "60s"
  },
  {
    time: "Step 2",
    step: "Apply Vitamin C brightening serum",
    duration: "30s"
  },
  { time: "Step 3", step: "Hyaluronic acid moisturizer", duration: "30s" },
  {
    time: "Step 4",
    step: "SPF 30+ sunscreen — non-negotiable",
    duration: "30s"
  },
  { time: "Step 5", step: "Light eye cream (optional)", duration: "20s" }
];
const DEFAULT_NIGHT = [
  { time: "Step 1", step: "Oil cleanse to remove sunscreen", duration: "90s" },
  { time: "Step 2", step: "Water-based second cleanse", duration: "60s" },
  {
    time: "Step 3",
    step: "Exfoliate 2–3× per week (AHA/BHA)",
    duration: "60s"
  },
  { time: "Step 4", step: "Retinol serum (start low 0.025%)", duration: "30s" },
  { time: "Step 5", step: "Rich repair moisturizer + seal", duration: "30s" }
];
const DIET_EAT = [
  "Berries",
  "Green tea",
  "Avocado",
  "Wild salmon",
  "Spinach",
  "Dark chocolate",
  "Pumpkin seeds"
];
const DIET_AVOID = [
  "Refined sugar",
  "Dairy (if acne)",
  "Processed oils",
  "Alcohol",
  "Fried fast food"
];
const SKIN_TIPS = [
  "Always remove makeup before sleeping — clogged pores overnight age skin 3× faster.",
  "Drink 2.5L+ water daily. Hydration is the cheapest glow serum.",
  "Silk pillowcase reduces friction, preventing morning puffiness.",
  "Patch test every new product on your jaw 24h before full face use.",
  "SPF is your #1 anti-aging investment — even on cloudy days."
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
function RoutineSteps({
  steps
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: steps.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: i * 0.06 },
      className: "flex items-start gap-3",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold font-display",
            style: {
              background: "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
              color: "white",
              boxShadow: "0 0 8px oklch(0.62 0.22 270 / 0.4)"
            },
            children: i + 1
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
    `${s.time}-${i}`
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
      onAnimationComplete: () => setTimeout(onDone, 3200),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 overflow-hidden rounded-2xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute left-0 right-0 h-0.5",
              style: {
                background: "linear-gradient(90deg, transparent, #00E5FF, transparent)"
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
                background: "rgba(0,229,255,0.08)"
              }
            },
            `h-${i}`
          )),
          [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-0 bottom-0 w-px",
              style: {
                left: `${i / 7 * 100}%`,
                background: "rgba(0,229,255,0.08)"
              }
            },
            `v-${i}`
          ))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative z-10 flex flex-col items-center gap-3",
            animate: { opacity: [0.6, 1, 0.6] },
            transition: { duration: 1.5, repeat: Number.POSITIVE_INFINITY },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-8 h-8 text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-sm font-semibold font-display",
                  style: { color: "#00E5FF" },
                  children: "Aura is analyzing your skin…"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: [0, 0.2, 0.4].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "w-2 h-2 rounded-full",
                  style: { background: "#7C4DFF" },
                  animate: { scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] },
                  transition: {
                    duration: 0.8,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: d
                  }
                },
                `dot-scan-${d}`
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
              alt: "skin scan",
              className: "w-12 h-12 rounded-xl object-cover flex-shrink-0"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
              style: { background: "rgba(124,77,255,0.15)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-6 h-6 text-primary" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Skin Scan" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: date }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-xs",
                  style: { color: scoreColor(report.acneLevel, 5, true) },
                  children: [
                    "Acne ",
                    report.acneLevel,
                    "/5"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-xs",
                  style: { color: scoreColor(report.smoothnessScore, 100) },
                  children: [
                    "Smooth ",
                    report.smoothnessScore,
                    "%"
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
function SkinPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const principalId = (identity == null ? void 0 : identity.getPrincipal().toString()) ?? "guest";
  const [image, setImage] = reactExports.useState(null);
  const [scanning, setScanning] = reactExports.useState(false);
  const [report, setReport] = reactExports.useState(
    () => skinApi.getLatest(principalId)
  );
  const [history, setHistory] = reactExports.useState(
    () => skinApi.getReports(principalId)
  );
  const [routineTab, setRoutineTab] = reactExports.useState("morning");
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
      id: `skin_${Date.now()}`,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      imageUrl: image ?? void 0,
      acneLevel: Math.floor(Math.random() * 3),
      oilinessLevel: Math.floor(Math.random() * 4),
      smoothnessScore: Math.floor(60 + Math.random() * 35),
      darkSpotsDetected: Math.random() > 0.5,
      morningRoutine: DEFAULT_MORNING,
      nightRoutine: DEFAULT_NIGHT,
      dietPlan: { eat: DIET_EAT, avoid: DIET_AVOID },
      tips: SKIN_TIPS
    };
    skinApi.saveReport(principalId, newReport);
    setReport(newReport);
    setHistory(skinApi.getReports(principalId));
  };
  const deleteReport = (id) => {
    const updated = history.filter((r) => r.id !== id);
    localStorage.setItem(
      `auraflow_${principalId}_skin_reports`,
      JSON.stringify(updated)
    );
    setHistory(updated);
    if ((report == null ? void 0 : report.id) === id) setReport(updated[0] ?? null);
  };
  const currentMorning = (report == null ? void 0 : report.morningRoutine) ?? DEFAULT_MORNING;
  const currentNight = (report == null ? void 0 : report.nightRoutine) ?? DEFAULT_NIGHT;
  const currentDiet = (report == null ? void 0 : report.dietPlan) ?? { eat: DIET_EAT, avoid: DIET_AVOID };
  const currentTips = (report == null ? void 0 : report.tips) ?? SKIN_TIPS;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh pb-28",
      style: {
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)"
      },
      "data-ocid": "skin-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 px-4 pt-6 pb-4 sticky top-0 z-20",
            style: {
              background: "rgba(11,15,26,0.85)",
              backdropFilter: "blur(12px)",
              borderBottom: "1px solid rgba(124,77,255,0.12)"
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
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-bold font-display text-foreground leading-none", children: "Skin AI ✨" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "AI-powered skincare analysis" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 flex flex-col gap-5 pt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "lg", "data-ocid": "skin-upload", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "relative w-full max-w-xs aspect-square rounded-2xl overflow-hidden flex items-center justify-center",
                style: {
                  background: "rgba(124,77,255,0.08)",
                  border: "2px dashed rgba(124,77,255,0.25)"
                },
                children: [
                  image ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: image,
                      alt: "skin preview",
                      className: "w-full h-full object-cover"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 text-center px-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-16 h-16 rounded-2xl flex items-center justify-center animate-breathing",
                        style: {
                          background: "rgba(124,77,255,0.15)",
                          border: "1px solid rgba(124,77,255,0.3)"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-8 h-8 text-primary" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Upload Skin Photo" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "AI creates your personalized routine" })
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
                    background: "rgba(124,77,255,0.15)",
                    border: "1px solid rgba(124,77,255,0.3)",
                    color: "#a78bfa"
                  },
                  "data-ocid": "skin-gallery-btn",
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
                  "data-ocid": "skin-analyze-btn",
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
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-accent" }),
                  " Analysis Results"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ScoreBar,
                  {
                    label: "Acne Level",
                    value: report.acneLevel,
                    max: 5,
                    inverted: true,
                    icon: "🔴"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ScoreBar,
                  {
                    label: "Oiliness Level",
                    value: report.oilinessLevel,
                    max: 5,
                    inverted: true,
                    icon: "💧"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ScoreBar,
                  {
                    label: "Smoothness Score",
                    value: report.smoothnessScore,
                    max: 100,
                    icon: "✨"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold font-display text-foreground", children: "Dark Spots" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-xs font-bold px-3 py-1 rounded-full",
                      style: report.darkSpotsDetected ? {
                        background: "rgba(239,68,68,0.15)",
                        color: "#f87171",
                        border: "1px solid rgba(239,68,68,0.3)"
                      } : {
                        background: "rgba(34,197,94,0.15)",
                        color: "#4ade80",
                        border: "1px solid rgba(34,197,94,0.3)"
                      },
                      children: report.darkSpotsDetected ? "Detected" : "None detected"
                    }
                  )
                ] }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold font-display text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }),
              " Skincare Routine"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex rounded-2xl p-1 gap-1",
                style: {
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(124,77,255,0.15)"
                },
                children: ["morning", "night"].map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setRoutineTab(tab),
                    className: cn(
                      "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold font-display transition-smooth",
                      routineTab === tab ? "text-white" : "text-muted-foreground"
                    ),
                    style: routineTab === tab ? {
                      background: "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                      boxShadow: "0 0 16px oklch(0.62 0.22 270 / 0.3)"
                    } : {},
                    "data-ocid": `skin-tab-${tab}`,
                    children: [
                      tab === "morning" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🌙" }),
                      tab === "morning" ? "Morning" : "Night"
                    ]
                  },
                  tab
                ))
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, x: routineTab === "morning" ? -12 : 12 },
                animate: { opacity: 1, x: 0 },
                exit: { opacity: 0 },
                transition: { duration: 0.25 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  RoutineSteps,
                  {
                    steps: routineTab === "morning" ? currentMorning : currentNight
                  }
                )
              },
              routineTab
            ) }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", "data-ocid": "skin-diet", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold font-display text-foreground mb-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { className: "w-4 h-4 text-accent" }),
              " Skin Diet Plan"
            ] }),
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
          /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", "data-ocid": "skin-tips", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold font-display text-foreground mb-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-primary" }),
              " Aura Skin Tips"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: currentTips.map((tip) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent text-xs mt-0.5 flex-shrink-0", children: "💡" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground/80 font-body", children: tip })
            ] }, tip.slice(0, 20))) })
          ] }),
          history.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", "data-ocid": "skin-history", children: [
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
  SkinPage as default
};
