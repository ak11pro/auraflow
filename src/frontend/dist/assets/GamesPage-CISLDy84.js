import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-72IJiV0A.js";
import { a as BottomNav, R as ROUTES } from "./BottomNav-Bf5OJ_Ex.js";
import { G as GlassCard } from "./GlassCard-BJRmFd11.js";
import { f as formatDuration } from "./date-C_C6dkOA.js";
import { A as ArrowLeft } from "./arrow-left-CIpu66Ye.js";
import { A as AnimatePresence } from "./index-BbX5prxg.js";
import { m as motion } from "./proxy-CY5XdeXb.js";
import { P as Play, R as RotateCcw } from "./rotate-ccw-DKTgbT0w.js";
import { T as Trophy } from "./trophy-DmGw_QBJ.js";
const GAMES = [
  {
    id: "eye_test",
    name: "Eye Test",
    emoji: "👁️",
    desc: "Test & sharpen your vision",
    color: "oklch(0.68 0.21 188)"
  },
  {
    id: "breathing",
    name: "Breathing Game",
    emoji: "🌬️",
    desc: "Train breath control & capacity",
    color: "oklch(0.62 0.22 270)"
  },
  {
    id: "ear_test",
    name: "Ear Test",
    emoji: "👂",
    desc: "Check your hearing ability",
    color: "oklch(0.72 0.16 60)"
  },
  {
    id: "grip",
    name: "Grip Test",
    emoji: "✊",
    desc: "Test & improve grip strength",
    color: "oklch(0.65 0.19 45)"
  }
];
const EYE_ROWS = [
  "E F P T O Z",
  "L P E D F C",
  "F E L O P Z",
  "P E C F D",
  "E D F C Z",
  "F E L O"
];
function EyeTestGame() {
  const [rowIndex, setRowIndex] = reactExports.useState(0);
  const [done, setDone] = reactExports.useState(false);
  const getVisionLabel = () => {
    if (rowIndex >= 5) return "20/20 — Excellent vision! 🎉";
    if (rowIndex >= 3) return "20/40 — Normal range 👍";
    if (rowIndex >= 1) return "20/80 — Consider an eye check";
    return "20/200 — Visit an optometrist";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex flex-col items-center gap-5 py-4",
      "data-ocid": "eye-test-game",
      children: done ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          className: "text-center flex flex-col items-center gap-4 py-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl", children: "👁️" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground", children: "Eye Test Complete!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 font-body", children: getVisionLabel() })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", className: "w-full max-w-xs text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-3xl font-bold font-display text-primary", children: [
                "Row ",
                rowIndex
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body mt-1", children: [
                "of ",
                EYE_ROWS.length,
                " rows"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body text-center max-w-xs", children: "💡 Improve vision: Regular screen breaks, Palming exercise, adequate sleep, omega-3 diet." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  setRowIndex(0);
                  setDone(false);
                },
                className: "btn-primary px-8 flex items-center gap-2 h-12",
                "data-ocid": "eye-test-restart",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-4 h-4" }),
                  " Try Again"
                ]
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4 w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body", children: [
          "Can you clearly read row ",
          rowIndex + 1,
          "?"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-full rounded-2xl p-5 flex flex-col items-center gap-2",
            style: {
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)"
            },
            children: EYE_ROWS.slice(0, rowIndex + 1).map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "font-mono font-bold text-foreground text-center tracking-[0.2em]",
                style: {
                  fontSize: `${Math.max(10, 30 - i * 4)}px`,
                  opacity: i < rowIndex ? 0.3 : 1
                },
                children: row
              },
              row
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => rowIndex < EYE_ROWS.length - 1 ? setRowIndex((r) => r + 1) : setDone(true),
              className: "flex-1 btn-primary h-12 text-sm flex items-center justify-center gap-1",
              "data-ocid": "eye-test-yes",
              children: "✓ Yes, clearly"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setDone(true),
              className: "flex-1 h-12 rounded-2xl text-sm font-display font-medium",
              style: {
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)"
              },
              "data-ocid": "eye-test-no",
              children: "✗ Too blurry"
            }
          )
        ] })
      ] })
    }
  );
}
function BreathingGame() {
  const [phase, setPhase] = reactExports.useState(
    "idle"
  );
  const [seconds, setSeconds] = reactExports.useState(0);
  const [bestHold, setBestHold] = reactExports.useState(0);
  const intervalRef = reactExports.useRef(null);
  const clearTimer = reactExports.useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);
  reactExports.useEffect(() => clearTimer, [clearTimer]);
  function start() {
    setPhase("inhale");
    setSeconds(0);
    clearTimer();
    let s = 0;
    intervalRef.current = setInterval(() => {
      s++;
      setSeconds(s);
    }, 1e3);
  }
  function stopHold() {
    clearTimer();
    setBestHold((b) => Math.max(b, seconds));
    setPhase("exhale");
    setTimeout(() => {
      setPhase("idle");
      setSeconds(0);
    }, 3e3);
  }
  reactExports.useEffect(() => {
    if (phase === "inhale" && seconds >= 4) {
      setPhase("hold");
    }
  }, [phase, seconds]);
  const scale = phase === "inhale" || phase === "hold" ? "scale(1.3)" : phase === "exhale" ? "scale(0.8)" : "scale(1)";
  const label = phase === "idle" ? "Tap to Start" : phase === "inhale" ? "Breathe In..." : phase === "hold" ? "Hold! Tap to release" : "Breathe Out...";
  const ringColor = phase === "hold" ? "rgba(0,229,255,0.6)" : phase === "exhale" ? "rgba(124,77,255,0.4)" : "rgba(124,77,255,0.5)";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center gap-6 py-6",
      "data-ocid": "breathing-game",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-center w-52 h-52", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 rounded-full transition-all duration-1000",
              style: {
                border: `2px solid ${ringColor}`,
                transform: scale,
                boxShadow: `0 0 30px ${ringColor}`
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "w-40 h-40 rounded-full cursor-pointer transition-all duration-1000 flex items-center justify-center",
              style: {
                background: "radial-gradient(circle, rgba(0,229,255,0.35) 0%, oklch(0.62 0.22 270) 60%, rgba(20,10,50,0.9) 100%)",
                boxShadow: `0 0 ${phase === "hold" ? "50px" : "20px"} oklch(0.62 0.22 270 / 0.5)`,
                transform: scale
              },
              onClick: phase === "idle" ? start : phase === "hold" ? stopHold : void 0,
              "aria-label": label,
              "data-ocid": "breathing-game-orb",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold font-display text-white text-center px-4", children: label })
            }
          ),
          phase !== "idle" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "absolute -bottom-8 text-2xl font-bold font-display text-foreground", children: formatDuration(seconds) })
        ] }),
        bestHold > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "sm", className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Best hold time" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-accent", children: formatDuration(bestHold) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-body mt-1", children: bestHold >= 60 ? "Elite!" : bestHold >= 30 ? "Great!" : "Keep practicing" })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body text-center max-w-xs px-4", children: "💡 Inhale 4s → Hold as long as possible → Exhale slowly. Regular practice expands lung capacity." })
      ]
    }
  );
}
const EAR_FREQUENCIES = [
  { hz: 250, label: "Low bass (250 Hz)", level: "Normal hearing range" },
  { hz: 1e3, label: "Mid tone (1 kHz)", level: "Speech clarity range" },
  { hz: 4e3, label: "High tone (4 kHz)", level: "High frequency range" },
  { hz: 8e3, label: "Very high (8 kHz)", level: "Ultra-high range" }
];
function EarTestGame() {
  const [step, setStep] = reactExports.useState(0);
  const [results, setResults] = reactExports.useState([]);
  const [done, setDone] = reactExports.useState(false);
  const [playing, setPlaying] = reactExports.useState(false);
  const audioCtxRef = reactExports.useRef(null);
  function getAudioCtx() {
    if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
      audioCtxRef.current = new AudioContext();
    }
    return audioCtxRef.current;
  }
  function playTone(hz) {
    const ctx = getAudioCtx();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    oscillator.frequency.setValueAtTime(hz, ctx.currentTime);
    oscillator.type = "sine";
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.05);
    gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 1.6);
    setPlaying(true);
    setTimeout(() => setPlaying(false), 1700);
  }
  function answer(heard) {
    const next = [...results, heard];
    setResults(next);
    if (step + 1 >= EAR_FREQUENCIES.length) {
      setDone(true);
    } else {
      setStep((s) => s + 1);
    }
  }
  const score = results.filter(Boolean).length;
  const current = EAR_FREQUENCIES[step];
  const getHearingLabel = () => {
    if (score === 4)
      return "Excellent hearing! Your ears are in great shape. 🎉";
    if (score === 3)
      return "Good hearing. Minor high-frequency loss is common.";
    if (score === 2)
      return "Moderate hearing. Consider reducing loud exposures.";
    return "Some hearing loss detected. Consider a professional hearing test.";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex flex-col items-center gap-5 py-4",
      "data-ocid": "ear-test-game",
      children: done ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          className: "text-center flex flex-col items-center gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl", children: "👂" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground", children: "Ear Test Complete!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 font-body", children: getHearingLabel() })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2 w-full max-w-xs", children: EAR_FREQUENCIES.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "sm", className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body", children: [
                f.hz,
                " Hz"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg", children: results[i] ? "✅" : "❌" })
            ] }, f.hz)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", className: "w-full max-w-xs text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-3xl font-bold font-display text-primary", children: [
                score,
                "/4"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-1", children: "frequencies heard" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center max-w-xs font-body", children: "💡 Protect hearing: limit headphone volume to 60%, avoid prolonged loud environments." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  setStep(0);
                  setResults([]);
                  setDone(false);
                },
                className: "btn-primary px-8 flex items-center gap-2 h-12",
                "data-ocid": "ear-test-restart",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-4 h-4" }),
                  " Try Again"
                ]
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-5 w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: EAR_FREQUENCIES.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-8 h-1.5 rounded-full transition-all",
            style: {
              background: i < step ? "oklch(0.68 0.21 150)" : i === step ? "oklch(0.62 0.22 270)" : "rgba(255,255,255,0.15)"
            }
          },
          String(i)
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground", children: current.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: current.level })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            animate: playing ? { scale: [1, 1.1, 1], opacity: [1, 0.7, 1] } : {},
            transition: {
              duration: 0.4,
              repeat: playing ? Number.POSITIVE_INFINITY : 0
            },
            className: "w-28 h-28 rounded-full flex items-center justify-center",
            style: {
              background: playing ? "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.3), oklch(0.68 0.21 188 / 0.3))" : "rgba(255,255,255,0.05)",
              border: `2px solid ${playing ? "oklch(0.68 0.21 188)" : "rgba(255,255,255,0.1)"}`,
              boxShadow: playing ? "0 0 30px oklch(0.68 0.21 188 / 0.4)" : "none"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl", children: playing ? "🔊" : "👂" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => playTone(current.hz),
            disabled: playing,
            className: "btn-primary px-8 flex items-center gap-2 h-12 disabled:opacity-60",
            "data-ocid": "ear-play-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4" }),
              playing ? "Playing..." : "Play Tone"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body text-center", children: [
          "Could you hear the ",
          current.hz,
          " Hz tone?"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => answer(true),
              className: "flex-1 btn-primary h-12 text-sm flex items-center justify-center gap-1",
              "data-ocid": "ear-yes-btn",
              children: "✓ Yes, I heard it"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => answer(false),
              className: "flex-1 h-12 rounded-2xl text-sm font-display font-medium",
              style: {
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)"
              },
              "data-ocid": "ear-no-btn",
              children: "✗ Couldn't hear"
            }
          )
        ] })
      ] })
    }
  );
}
function GripTestGame() {
  const [taps, setTaps] = reactExports.useState(0);
  const [running, setRunning] = reactExports.useState(false);
  const [timeLeft, setTimeLeft] = reactExports.useState(10);
  const [bestScore, setBestScore] = reactExports.useState(0);
  const intervalRef = reactExports.useRef(null);
  reactExports.useEffect(
    () => () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    },
    []
  );
  function startGame() {
    setTaps(0);
    setTimeLeft(10);
    setRunning(true);
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          return 0;
        }
        return t - 1;
      });
    }, 1e3);
  }
  function handleTap() {
    if (!running) return;
    setTaps((t) => {
      const next = t + 1;
      setBestScore((b) => Math.max(b, next));
      return next;
    });
  }
  const getGripLabel = () => {
    if (taps >= 70) return "Elite grip strength! 🔥";
    if (taps >= 55) return "Excellent! 💪";
    if (taps >= 40) return "Good grip 👍";
    if (taps >= 25) return "Average — keep practicing!";
    return "Beginner level — train daily!";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex flex-col items-center gap-5 py-4",
      "data-ocid": "grip-test-game",
      children: running ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-4xl font-bold font-display text-foreground", children: [
              timeLeft,
              "s"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "remaining" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl font-bold font-display text-primary", children: taps }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "taps" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.button,
          {
            type: "button",
            onClick: handleTap,
            className: "w-44 h-44 rounded-full text-6xl flex items-center justify-center select-none",
            style: {
              background: "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
              boxShadow: "0 0 40px oklch(0.62 0.22 270 / 0.5)"
            },
            whileTap: { scale: 0.88 },
            "aria-label": "Tap",
            "data-ocid": "grip-tap-btn",
            children: "✊"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body animate-pulse", children: "Tap as fast as you can!" })
      ] }) : taps > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          className: "text-center flex flex-col items-center gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl", children: "✊" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground", children: getGripLabel() }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body mt-1", children: [
                taps,
                " taps in 10 seconds"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-primary", children: taps }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "This round" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-2xl font-bold font-display",
                    style: { color: "oklch(0.72 0.16 60)" },
                    children: bestScore
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Personal best" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center max-w-xs font-body", children: "💡 Improve grip: Dead hangs, farmer carries, hand gripper exercises." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: startGame,
                className: "btn-primary px-8 flex items-center gap-2 h-12",
                "data-ocid": "grip-restart-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-4 h-4" }),
                  " Play Again"
                ]
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-5 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "text-6xl animate-float",
            style: { display: "inline-block" },
            children: "✊"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold font-display text-foreground", children: "Grip Strength Test" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mt-1", children: "Tap as fast as you can for 10 seconds" })
        ] }),
        bestScore > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "sm", className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 text-primary mx-auto mb-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Personal Best" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-bold font-display text-primary", children: [
            bestScore,
            " taps"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: startGame,
            className: "btn-primary px-10 flex items-center gap-2 h-12",
            "data-ocid": "grip-start-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4" }),
              " Start"
            ]
          }
        )
      ] })
    }
  );
}
function GamesPage() {
  const navigate = useNavigate();
  const [activeGame, setActiveGame] = reactExports.useState(null);
  const game = GAMES.find((g) => g.id === activeGame);
  if (activeGame && game) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-dvh pb-24",
        style: {
          background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)"
        },
        "data-ocid": "game-detail",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 pt-safe pt-6 pb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setActiveGame(null),
                className: "w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90",
                style: { background: "rgba(255,255,255,0.06)" },
                "aria-label": "Go back",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 text-muted-foreground" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold font-display text-foreground", children: [
              game.emoji,
              " ",
              game.name
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "mx-4 mb-4 rounded-2xl px-4 py-3 flex items-center gap-3",
              style: {
                background: `linear-gradient(135deg, ${game.color}18, ${game.color}08)`,
                border: `1px solid ${game.color}30`
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-2xl animate-float",
                    style: { display: "inline-block" },
                    children: game.emoji
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground", children: game.desc })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -20 },
              transition: { duration: 0.3 },
              children: [
                activeGame === "breathing" && /* @__PURE__ */ jsxRuntimeExports.jsx(BreathingGame, {}),
                activeGame === "eye_test" && /* @__PURE__ */ jsxRuntimeExports.jsx(EyeTestGame, {}),
                activeGame === "grip" && /* @__PURE__ */ jsxRuntimeExports.jsx(GripTestGame, {}),
                activeGame === "ear_test" && /* @__PURE__ */ jsxRuntimeExports.jsx(EarTestGame, {})
              ]
            },
            activeGame
          ) }) }),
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
      "data-ocid": "games-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 pt-safe pt-6 pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: ROUTES.HOME }),
              className: "w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90",
              style: { background: "rgba(255,255,255,0.06)" },
              "aria-label": "Go back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 text-muted-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold font-display text-foreground flex items-center gap-2", children: [
              "Health Games",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-float", style: { display: "inline-block" }, children: "🎮" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Train your senses daily" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 mb-6", children: GAMES.map(({ id, name, emoji, desc, color }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: i * 0.08 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveGame(id),
                  className: "w-full glass-card glass-card-hover p-4 flex flex-col items-center gap-3 transition-all active:scale-95",
                  "data-ocid": `game-card-${id}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-14 h-14 rounded-2xl flex items-center justify-center text-3xl",
                        style: {
                          background: `${color}18`,
                          border: `1px solid ${color}30`,
                          boxShadow: `0 0 16px ${color}20`
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "animate-float",
                            style: { display: "inline-block" },
                            children: emoji
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold font-display text-foreground", children: name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-body mt-0.5", children: desc })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium font-display",
                        style: {
                          background: `${color}18`,
                          color,
                          border: `1px solid ${color}30`
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-2.5 h-2.5" }),
                          " Play"
                        ]
                      }
                    )
                  ]
                }
              )
            },
            id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-2xl p-4 flex items-start gap-3",
              style: {
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl flex-shrink-0", children: "💡" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Daily Tip" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-0.5", children: "Play at least 2 games daily to earn bonus XP and track your sensory health improvement over time." })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
      ]
    }
  );
}
export {
  GamesPage as default
};
