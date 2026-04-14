import { u as useNavigate, b as useInternetIdentity, r as reactExports, j as jsxRuntimeExports } from "./index-72IJiV0A.js";
import { c as createLucideIcon, d as BREATHING_PATTERNS, a as BottomNav, R as ROUTES } from "./BottomNav-Bf5OJ_Ex.js";
import { G as GlassCard } from "./GlassCard-BJRmFd11.js";
import { m as meditationApi } from "./api-DcEjDksj.js";
import { f as formatDuration } from "./date-C_C6dkOA.js";
import { A as ArrowLeft } from "./arrow-left-CIpu66Ye.js";
import { S as Star } from "./star-BmwN7_gt.js";
import { R as RotateCcw, P as Play } from "./rotate-ccw-DKTgbT0w.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
];
const Pause = createLucideIcon("pause", __iconNode);
const SESSION_TYPES = [
  {
    type: "focus",
    label: "Deep Focus",
    emoji: "🎯",
    duration: 10,
    desc: "Sharpen your concentration",
    frequency: "432Hz Focus",
    color: "oklch(0.62 0.22 270)",
    pattern: "energize"
  },
  {
    type: "sleep",
    label: "Sleep Well",
    emoji: "🌙",
    duration: 15,
    desc: "Calm your mind for sleep",
    frequency: "528Hz Calm",
    color: "oklch(0.55 0.18 240)",
    pattern: "calm"
  },
  {
    type: "anxiety_relief",
    label: "Anxiety Relief",
    emoji: "🌊",
    duration: 8,
    desc: "Release tension and stress",
    frequency: "528Hz Calm",
    color: "oklch(0.68 0.21 188)",
    pattern: "box"
  },
  {
    type: "breathing",
    label: "4-7-8 Breathwork",
    emoji: "🫁",
    duration: 5,
    desc: "Reset your nervous system",
    frequency: "639Hz Heart",
    color: "oklch(0.64 0.18 150)",
    pattern: "calm"
  },
  {
    type: "body_scan",
    label: "Body Scan",
    emoji: "🧘",
    duration: 12,
    desc: "Full body relaxation",
    frequency: "528Hz Calm",
    color: "oklch(0.62 0.22 270)",
    pattern: "box"
  }
];
const PHASE_GUIDANCE = {
  inhale: "Breathe in slowly through your nose…",
  hold: "Hold gently, stay relaxed…",
  exhale: "Release slowly through your mouth…",
  rest: "Rest in stillness…"
};
function CircularProgress({
  progress,
  color
}) {
  const radius = 110;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      width: 260,
      height: 260,
      viewBox: "0 0 260 260",
      className: "absolute inset-0 rotate-[-90deg]",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: 130,
            cy: 130,
            r: radius,
            fill: "none",
            stroke: "rgba(255,255,255,0.06)",
            strokeWidth: 6
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: 130,
            cy: 130,
            r: radius,
            fill: "none",
            stroke: color,
            strokeWidth: 6,
            strokeDasharray: circumference,
            strokeDashoffset: offset,
            strokeLinecap: "round",
            style: {
              transition: "stroke-dashoffset 1s linear",
              filter: `drop-shadow(0 0 6px ${color})`
            }
          }
        )
      ]
    }
  );
}
function BreathingOrb({
  phase,
  isRunning,
  color
}) {
  const scale = !isRunning ? "scale(1)" : phase.phase === "inhale" ? "scale(1.28)" : phase.phase === "hold" ? "scale(1.28)" : "scale(0.82)";
  const dur = phase.phase === "inhale" || phase.phase === "exhale" ? `${phase.durationSeconds}s` : "0.4s";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "w-36 h-36 rounded-full",
      style: {
        background: `radial-gradient(circle at 35% 30%, rgba(220,200,255,0.9), ${color} 40%, rgba(20,10,50,0.95))`,
        boxShadow: `0 0 50px ${color}70, 0 0 90px ${color}25`,
        transform: scale,
        transition: `transform ${dur} ease-in-out`
      }
    }
  );
}
function MeditationPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const principalId = (identity == null ? void 0 : identity.getPrincipal().toString()) ?? "guest";
  const [selectedType, setSelectedType] = reactExports.useState(null);
  const [isRunning, setIsRunning] = reactExports.useState(false);
  const [elapsed, setElapsed] = reactExports.useState(0);
  const [phaseElapsed, setPhaseElapsed] = reactExports.useState(0);
  const [phaseIndex, setPhaseIndex] = reactExports.useState(0);
  const [completed, setCompleted] = reactExports.useState(false);
  const intervalRef = reactExports.useRef(null);
  const [sessions, setSessions] = reactExports.useState(
    () => meditationApi.getSessions(principalId).slice(0, 5)
  );
  const session = SESSION_TYPES.find((s) => s.type === selectedType);
  const totalSeconds = ((session == null ? void 0 : session.duration) ?? 10) * 60;
  const phases = BREATHING_PATTERNS[(session == null ? void 0 : session.pattern) ?? "calm"];
  const currentPhase = phases[phaseIndex % phases.length];
  const tick = reactExports.useCallback(() => {
    setElapsed((e) => {
      if (e >= totalSeconds - 1) {
        setIsRunning(false);
        setCompleted(true);
        if (session) {
          const newSession = {
            id: Date.now().toString(),
            type: session.type,
            durationMinutes: session.duration,
            completedAt: (/* @__PURE__ */ new Date()).toISOString()
          };
          meditationApi.saveSession(principalId, newSession);
          setSessions((prev) => [newSession, ...prev].slice(0, 5));
        }
        return totalSeconds;
      }
      return e + 1;
    });
    setPhaseElapsed((pe) => {
      const phaseDur = phases[phaseIndex % phases.length].durationSeconds;
      if (pe + 1 >= phaseDur) {
        setPhaseIndex((pi) => pi + 1);
        return 0;
      }
      return pe + 1;
    });
  }, [totalSeconds, phases, phaseIndex, session, principalId]);
  reactExports.useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(tick, 1e3);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, tick]);
  function reset() {
    setIsRunning(false);
    setElapsed(0);
    setPhaseElapsed(0);
    setPhaseIndex(0);
    setCompleted(false);
  }
  const progress = totalSeconds > 0 ? elapsed / totalSeconds : 0;
  if (selectedType && session) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-dvh pb-24 flex flex-col",
        style: {
          background: "linear-gradient(160deg, #0B0F1A 0%, #0D1128 100%)"
        },
        "data-ocid": "meditation-session",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 pt-safe pt-6 pb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  reset();
                  setSelectedType(null);
                },
                className: "w-8 h-8 rounded-full flex items-center justify-center",
                style: { background: "rgba(255,255,255,0.06)" },
                "aria-label": "Go back",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 text-muted-foreground" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold font-display text-foreground", children: [
              session.emoji,
              " ",
              session.label
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "px-3 py-1 rounded-full text-xs font-semibold font-display",
                style: {
                  background: "rgba(0,229,255,0.1)",
                  color: "oklch(0.68 0.21 188)"
                },
                children: session.frequency
              }
            )
          ] }),
          completed ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center gap-6 px-6 animate-fade-up", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-24 h-24 rounded-full flex items-center justify-center animate-pulse-glow",
                style: {
                  background: "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                  boxShadow: "0 0 40px oklch(0.62 0.22 270 / 0.5)"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "✨" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: "Session Complete!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mt-1 font-body", children: [
                session.duration,
                " min of ",
                session.label
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "px-6 py-3 rounded-2xl flex items-center gap-2",
                style: {
                  background: "rgba(124,77,255,0.15)",
                  border: "1px solid rgba(124,77,255,0.3)"
                },
                "data-ocid": "session-xp-reward",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Star,
                    {
                      className: "w-5 h-5",
                      style: { color: "oklch(0.72 0.16 50)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold font-display text-foreground", children: "+5 XP Earned" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  reset();
                  setSelectedType(null);
                },
                className: "btn-primary px-8",
                "data-ocid": "session-new-btn",
                children: "Start New Session"
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center gap-8 px-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "relative w-[260px] h-[260px] flex items-center justify-center",
                "data-ocid": "breathing-circle",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircularProgress, { progress, color: session.color }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    BreathingOrb,
                    {
                      phase: currentPhase,
                      isRunning,
                      color: session.color
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-ocid": "phase-label", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-3xl font-bold font-display text-foreground animate-fade-up",
                  children: currentPhase.label
                },
                `${phaseIndex}-${currentPhase.phase}`
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 font-body", children: isRunning ? PHASE_GUIDANCE[currentPhase.phase] ?? "" : "Press play to begin" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-mono text-foreground/80 mt-3", children: formatDuration(totalSeconds - elapsed) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "mx-auto mt-3 h-1.5 w-32 rounded-full overflow-hidden",
                  style: { background: "rgba(255,255,255,0.08)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-full rounded-full",
                      style: {
                        width: `${phaseElapsed / currentPhase.durationSeconds * 100}%`,
                        background: session.color,
                        transition: "width 1s linear"
                      }
                    }
                  )
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: reset,
                  className: "w-12 h-12 rounded-full flex items-center justify-center transition-smooth active:scale-90",
                  style: { background: "rgba(255,255,255,0.06)" },
                  "aria-label": "Reset session",
                  "data-ocid": "meditation-reset",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-5 h-5 text-muted-foreground" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setIsRunning((r) => !r),
                  className: "w-20 h-20 rounded-full flex items-center justify-center transition-smooth active:scale-90",
                  style: {
                    background: `linear-gradient(135deg, ${session.color}, oklch(0.68 0.21 188))`,
                    boxShadow: `0 0 30px ${session.color}60`
                  },
                  "aria-label": isRunning ? "Pause session" : "Start session",
                  "data-ocid": "meditation-play-pause",
                  children: isRunning ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "w-8 h-8 text-white" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-8 h-8 text-white ml-1" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh pb-24",
      style: {
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)"
      },
      "data-ocid": "meditation-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 pt-safe pt-6 pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: ROUTES.HOME }),
              className: "w-8 h-8 rounded-full flex items-center justify-center",
              style: { background: "rgba(255,255,255,0.06)" },
              "aria-label": "Go back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 text-muted-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold font-display text-foreground", children: "Meditation 🧘" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 flex flex-col gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "lg", "data-ocid": "meditation-hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-20 h-20 rounded-full animate-breathing",
                style: {
                  background: "radial-gradient(circle at 35% 30%, rgba(200,180,255,0.9), oklch(0.62 0.22 270) 40%, rgba(40,20,80,0.95))",
                  boxShadow: "0 0 40px oklch(0.62 0.22 270 / 0.5)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Find Your Calm" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Guided breathing · Healing frequencies · Mindful sessions" })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold font-display text-muted-foreground uppercase tracking-wider", children: "Choose Session" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", "data-ocid": "session-type-chips", children: SESSION_TYPES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => {
                reset();
                setSelectedType(s.type);
              },
              className: "flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-semibold font-display transition-all active:scale-90",
              style: {
                background: "rgba(124,77,255,0.1)",
                border: "1px solid rgba(124,77,255,0.2)",
                color: "oklch(0.85 0.05 264)"
              },
              "data-ocid": `session-chip-${s.type}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: s.emoji }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: s.label })
              ]
            },
            s.type
          )) }),
          SESSION_TYPES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            GlassCard,
            {
              hover: true,
              glow: "primary",
              onClick: () => {
                reset();
                setSelectedType(s.type);
              },
              "data-ocid": `meditation-session-${s.type}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-3xl animate-breathing",
                    style: { display: "inline-block" },
                    children: s.emoji
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: s.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    s.desc,
                    " · ",
                    s.duration,
                    " min"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs font-semibold",
                    style: { color: "oklch(0.68 0.21 188)" },
                    children: s.frequency
                  }
                ) })
              ] })
            },
            s.type
          )),
          sessions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold font-display text-muted-foreground uppercase tracking-wider mt-1", children: "Recent Sessions" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "md", "data-ocid": "session-history", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: sessions.map((s) => {
              const sType = SESSION_TYPES.find((st) => st.type === s.type);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: (sType == null ? void 0 : sType.emoji) ?? "🧘" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: (sType == null ? void 0 : sType.label) ?? s.type }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: new Date(s.completedAt).toLocaleDateString(
                          "en-US",
                          {
                            weekday: "short",
                            month: "short",
                            day: "numeric"
                          }
                        ) })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Star,
                        {
                          className: "w-3 h-3",
                          style: { color: "oklch(0.72 0.16 50)" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold font-display text-foreground", children: "+5 XP" })
                    ] })
                  ]
                },
                s.id
              );
            }) }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
      ]
    }
  );
}
export {
  MeditationPage as default
};
