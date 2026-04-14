import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Play, RotateCcw, Trophy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { BottomNav } from "../components/BottomNav";
import { GlassCard } from "../components/GlassCard";
import { ROUTES } from "../lib/constants";
import { formatDuration } from "../lib/utils/date";

type GameType = "eye_test" | "breathing" | "ear_test" | "grip";

const GAMES = [
  {
    id: "eye_test" as GameType,
    name: "Eye Test",
    emoji: "👁️",
    desc: "Test & sharpen your vision",
    color: "oklch(0.68 0.21 188)",
  },
  {
    id: "breathing" as GameType,
    name: "Breathing Game",
    emoji: "🌬️",
    desc: "Train breath control & capacity",
    color: "oklch(0.62 0.22 270)",
  },
  {
    id: "ear_test" as GameType,
    name: "Ear Test",
    emoji: "👂",
    desc: "Check your hearing ability",
    color: "oklch(0.72 0.16 60)",
  },
  {
    id: "grip" as GameType,
    name: "Grip Test",
    emoji: "✊",
    desc: "Test & improve grip strength",
    color: "oklch(0.65 0.19 45)",
  },
];

const EYE_ROWS = [
  "E F P T O Z",
  "L P E D F C",
  "F E L O P Z",
  "P E C F D",
  "E D F C Z",
  "F E L O",
];

// ─── Eye Test ────────────────────────────────────────────────────────────────

function EyeTestGame() {
  const [rowIndex, setRowIndex] = useState(0);
  const [done, setDone] = useState(false);
  const getVisionLabel = () => {
    if (rowIndex >= 5) return "20/20 — Excellent vision! 🎉";
    if (rowIndex >= 3) return "20/40 — Normal range 👍";
    if (rowIndex >= 1) return "20/80 — Consider an eye check";
    return "20/200 — Visit an optometrist";
  };

  return (
    <div
      className="flex flex-col items-center gap-5 py-4"
      data-ocid="eye-test-game"
    >
      {done ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center flex flex-col items-center gap-4 py-4"
        >
          <span className="text-5xl">👁️</span>
          <div>
            <p className="text-xl font-bold font-display text-foreground">
              Eye Test Complete!
            </p>
            <p className="text-sm text-muted-foreground mt-1 font-body">
              {getVisionLabel()}
            </p>
          </div>
          <GlassCard padding="md" className="w-full max-w-xs text-center">
            <p className="text-3xl font-bold font-display text-primary">
              Row {rowIndex}
            </p>
            <p className="text-xs text-muted-foreground font-body mt-1">
              of {EYE_ROWS.length} rows
            </p>
          </GlassCard>
          <p className="text-xs text-muted-foreground font-body text-center max-w-xs">
            💡 Improve vision: Regular screen breaks, Palming exercise, adequate
            sleep, omega-3 diet.
          </p>
          <button
            type="button"
            onClick={() => {
              setRowIndex(0);
              setDone(false);
            }}
            className="btn-primary px-8 flex items-center gap-2 h-12"
            data-ocid="eye-test-restart"
          >
            <RotateCcw className="w-4 h-4" /> Try Again
          </button>
        </motion.div>
      ) : (
        <div className="flex flex-col items-center gap-4 w-full">
          <p className="text-xs text-muted-foreground font-body">
            Can you clearly read row {rowIndex + 1}?
          </p>
          {/* Eye chart rows */}
          <div
            className="w-full rounded-2xl p-5 flex flex-col items-center gap-2"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {EYE_ROWS.slice(0, rowIndex + 1).map((row, i) => (
              <div
                key={row}
                className="font-mono font-bold text-foreground text-center tracking-[0.2em]"
                style={{
                  fontSize: `${Math.max(10, 30 - i * 4)}px`,
                  opacity: i < rowIndex ? 0.3 : 1,
                }}
              >
                {row}
              </div>
            ))}
          </div>
          <div className="flex gap-3 w-full">
            <button
              type="button"
              onClick={() =>
                rowIndex < EYE_ROWS.length - 1
                  ? setRowIndex((r) => r + 1)
                  : setDone(true)
              }
              className="flex-1 btn-primary h-12 text-sm flex items-center justify-center gap-1"
              data-ocid="eye-test-yes"
            >
              ✓ Yes, clearly
            </button>
            <button
              type="button"
              onClick={() => setDone(true)}
              className="flex-1 h-12 rounded-2xl text-sm font-display font-medium"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
              data-ocid="eye-test-no"
            >
              ✗ Too blurry
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Breathing Game ──────────────────────────────────────────────────────────

function BreathingGame() {
  const [phase, setPhase] = useState<"idle" | "inhale" | "hold" | "exhale">(
    "idle",
  );
  const [seconds, setSeconds] = useState(0);
  const [bestHold, setBestHold] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  function start() {
    setPhase("inhale");
    setSeconds(0);
    clearTimer();
    let s = 0;
    intervalRef.current = setInterval(() => {
      s++;
      setSeconds(s);
    }, 1000);
  }

  function stopHold() {
    clearTimer();
    setBestHold((b) => Math.max(b, seconds));
    setPhase("exhale");
    setTimeout(() => {
      setPhase("idle");
      setSeconds(0);
    }, 3000);
  }

  // After 4s of inhale, auto-transition to hold
  useEffect(() => {
    if (phase === "inhale" && seconds >= 4) {
      setPhase("hold");
    }
  }, [phase, seconds]);

  const scale =
    phase === "inhale" || phase === "hold"
      ? "scale(1.3)"
      : phase === "exhale"
        ? "scale(0.8)"
        : "scale(1)";

  const label =
    phase === "idle"
      ? "Tap to Start"
      : phase === "inhale"
        ? "Breathe In..."
        : phase === "hold"
          ? "Hold! Tap to release"
          : "Breathe Out...";

  const ringColor =
    phase === "hold"
      ? "rgba(0,229,255,0.6)"
      : phase === "exhale"
        ? "rgba(124,77,255,0.4)"
        : "rgba(124,77,255,0.5)";

  return (
    <div
      className="flex flex-col items-center gap-6 py-6"
      data-ocid="breathing-game"
    >
      <div className="relative flex items-center justify-center w-52 h-52">
        {/* Outer ring pulse */}
        <div
          className="absolute inset-0 rounded-full transition-all duration-1000"
          style={{
            border: `2px solid ${ringColor}`,
            transform: scale,
            boxShadow: `0 0 30px ${ringColor}`,
          }}
        />
        <button
          type="button"
          className="w-40 h-40 rounded-full cursor-pointer transition-all duration-1000 flex items-center justify-center"
          style={{
            background:
              "radial-gradient(circle, rgba(0,229,255,0.35) 0%, oklch(0.62 0.22 270) 60%, rgba(20,10,50,0.9) 100%)",
            boxShadow: `0 0 ${phase === "hold" ? "50px" : "20px"} oklch(0.62 0.22 270 / 0.5)`,
            transform: scale,
          }}
          onClick={
            phase === "idle" ? start : phase === "hold" ? stopHold : undefined
          }
          aria-label={label}
          data-ocid="breathing-game-orb"
        >
          <p className="text-sm font-bold font-display text-white text-center px-4">
            {label}
          </p>
        </button>
        {phase !== "idle" && (
          <p className="absolute -bottom-8 text-2xl font-bold font-display text-foreground">
            {formatDuration(seconds)}
          </p>
        )}
      </div>

      {bestHold > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard padding="sm" className="text-center">
            <p className="text-xs text-muted-foreground font-body">
              Best hold time
            </p>
            <p className="text-xl font-bold font-display text-accent">
              {formatDuration(bestHold)}
            </p>
            <p className="text-[10px] text-muted-foreground font-body mt-1">
              {bestHold >= 60
                ? "Elite!"
                : bestHold >= 30
                  ? "Great!"
                  : "Keep practicing"}
            </p>
          </GlassCard>
        </motion.div>
      )}
      <p className="text-xs text-muted-foreground font-body text-center max-w-xs px-4">
        💡 Inhale 4s → Hold as long as possible → Exhale slowly. Regular
        practice expands lung capacity.
      </p>
    </div>
  );
}

// ─── Ear Test ────────────────────────────────────────────────────────────────

const EAR_FREQUENCIES = [
  { hz: 250, label: "Low bass (250 Hz)", level: "Normal hearing range" },
  { hz: 1000, label: "Mid tone (1 kHz)", level: "Speech clarity range" },
  { hz: 4000, label: "High tone (4 kHz)", level: "High frequency range" },
  { hz: 8000, label: "Very high (8 kHz)", level: "Ultra-high range" },
];

function EarTestGame() {
  const [step, setStep] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [done, setDone] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  function getAudioCtx() {
    if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
      audioCtxRef.current = new AudioContext();
    }
    return audioCtxRef.current;
  }

  function playTone(hz: number) {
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

  function answer(heard: boolean) {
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

  return (
    <div
      className="flex flex-col items-center gap-5 py-4"
      data-ocid="ear-test-game"
    >
      {done ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center flex flex-col items-center gap-4"
        >
          <span className="text-5xl">👂</span>
          <div>
            <p className="text-xl font-bold font-display text-foreground">
              Ear Test Complete!
            </p>
            <p className="text-sm text-muted-foreground mt-1 font-body">
              {getHearingLabel()}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 w-full max-w-xs">
            {EAR_FREQUENCIES.map((f, i) => (
              <GlassCard key={f.hz} padding="sm" className="text-center">
                <p className="text-xs text-muted-foreground font-body">
                  {f.hz} Hz
                </p>
                <p className="text-lg">{results[i] ? "✅" : "❌"}</p>
              </GlassCard>
            ))}
          </div>
          <GlassCard padding="md" className="w-full max-w-xs text-center">
            <p className="text-3xl font-bold font-display text-primary">
              {score}/4
            </p>
            <p className="text-xs text-muted-foreground font-body mt-1">
              frequencies heard
            </p>
          </GlassCard>
          <p className="text-xs text-muted-foreground text-center max-w-xs font-body">
            💡 Protect hearing: limit headphone volume to 60%, avoid prolonged
            loud environments.
          </p>
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setResults([]);
              setDone(false);
            }}
            className="btn-primary px-8 flex items-center gap-2 h-12"
            data-ocid="ear-test-restart"
          >
            <RotateCcw className="w-4 h-4" /> Try Again
          </button>
        </motion.div>
      ) : (
        <div className="flex flex-col items-center gap-5 w-full">
          {/* Progress */}
          <div className="flex gap-2">
            {EAR_FREQUENCIES.map((_, i) => (
              <div
                key={String(i)}
                className="w-8 h-1.5 rounded-full transition-all"
                style={{
                  background:
                    i < step
                      ? "oklch(0.68 0.21 150)"
                      : i === step
                        ? "oklch(0.62 0.22 270)"
                        : "rgba(255,255,255,0.15)",
                }}
              />
            ))}
          </div>

          <div className="text-center">
            <p className="text-sm font-display font-semibold text-foreground">
              {current.label}
            </p>
            <p className="text-xs text-muted-foreground font-body">
              {current.level}
            </p>
          </div>

          {/* Big ear icon with animation */}
          <motion.div
            animate={
              playing ? { scale: [1, 1.1, 1], opacity: [1, 0.7, 1] } : {}
            }
            transition={{
              duration: 0.4,
              repeat: playing ? Number.POSITIVE_INFINITY : 0,
            }}
            className="w-28 h-28 rounded-full flex items-center justify-center"
            style={{
              background: playing
                ? "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.3), oklch(0.68 0.21 188 / 0.3))"
                : "rgba(255,255,255,0.05)",
              border: `2px solid ${playing ? "oklch(0.68 0.21 188)" : "rgba(255,255,255,0.1)"}`,
              boxShadow: playing
                ? "0 0 30px oklch(0.68 0.21 188 / 0.4)"
                : "none",
            }}
          >
            <span className="text-5xl">{playing ? "🔊" : "👂"}</span>
          </motion.div>

          <button
            type="button"
            onClick={() => playTone(current.hz)}
            disabled={playing}
            className="btn-primary px-8 flex items-center gap-2 h-12 disabled:opacity-60"
            data-ocid="ear-play-btn"
          >
            <Play className="w-4 h-4" />
            {playing ? "Playing..." : "Play Tone"}
          </button>

          <p className="text-sm text-muted-foreground font-body text-center">
            Could you hear the {current.hz} Hz tone?
          </p>

          <div className="flex gap-3 w-full">
            <button
              type="button"
              onClick={() => answer(true)}
              className="flex-1 btn-primary h-12 text-sm flex items-center justify-center gap-1"
              data-ocid="ear-yes-btn"
            >
              ✓ Yes, I heard it
            </button>
            <button
              type="button"
              onClick={() => answer(false)}
              className="flex-1 h-12 rounded-2xl text-sm font-display font-medium"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
              data-ocid="ear-no-btn"
            >
              ✗ Couldn't hear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Grip Test ───────────────────────────────────────────────────────────────

function GripTestGame() {
  const [taps, setTaps] = useState(0);
  const [running, setRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);
  const [bestScore, setBestScore] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(
    () => () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    },
    [],
  );

  function startGame() {
    setTaps(0);
    setTimeLeft(10);
    setRunning(true);
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(intervalRef.current!);
          setRunning(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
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

  return (
    <div
      className="flex flex-col items-center gap-5 py-4"
      data-ocid="grip-test-game"
    >
      {running ? (
        <>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-4xl font-bold font-display text-foreground">
                {timeLeft}s
              </p>
              <p className="text-xs text-muted-foreground font-body">
                remaining
              </p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold font-display text-primary">
                {taps}
              </p>
              <p className="text-xs text-muted-foreground font-body">taps</p>
            </div>
          </div>
          <motion.button
            type="button"
            onClick={handleTap}
            className="w-44 h-44 rounded-full text-6xl flex items-center justify-center select-none"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
              boxShadow: "0 0 40px oklch(0.62 0.22 270 / 0.5)",
            }}
            whileTap={{ scale: 0.88 }}
            aria-label="Tap"
            data-ocid="grip-tap-btn"
          >
            ✊
          </motion.button>
          <p className="text-sm text-muted-foreground font-body animate-pulse">
            Tap as fast as you can!
          </p>
        </>
      ) : taps > 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center flex flex-col items-center gap-4"
        >
          <span className="text-5xl">✊</span>
          <div>
            <p className="text-xl font-bold font-display text-foreground">
              {getGripLabel()}
            </p>
            <p className="text-sm text-muted-foreground font-body mt-1">
              {taps} taps in 10 seconds
            </p>
          </div>
          <div className="flex gap-3">
            <GlassCard padding="md" className="text-center">
              <p className="text-2xl font-bold font-display text-primary">
                {taps}
              </p>
              <p className="text-xs text-muted-foreground font-body">
                This round
              </p>
            </GlassCard>
            <GlassCard padding="md" className="text-center">
              <p
                className="text-2xl font-bold font-display"
                style={{ color: "oklch(0.72 0.16 60)" }}
              >
                {bestScore}
              </p>
              <p className="text-xs text-muted-foreground font-body">
                Personal best
              </p>
            </GlassCard>
          </div>
          <p className="text-xs text-muted-foreground text-center max-w-xs font-body">
            💡 Improve grip: Dead hangs, farmer carries, hand gripper exercises.
          </p>
          <button
            type="button"
            onClick={startGame}
            className="btn-primary px-8 flex items-center gap-2 h-12"
            data-ocid="grip-restart-btn"
          >
            <RotateCcw className="w-4 h-4" /> Play Again
          </button>
        </motion.div>
      ) : (
        <div className="flex flex-col items-center gap-5 text-center">
          <span
            className="text-6xl animate-float"
            style={{ display: "inline-block" }}
          >
            ✊
          </span>
          <div>
            <p className="text-base font-semibold font-display text-foreground">
              Grip Strength Test
            </p>
            <p className="text-sm text-muted-foreground font-body mt-1">
              Tap as fast as you can for 10 seconds
            </p>
          </div>
          {bestScore > 0 && (
            <GlassCard padding="sm" className="text-center">
              <Trophy className="w-4 h-4 text-primary mx-auto mb-1" />
              <p className="text-xs text-muted-foreground font-body">
                Personal Best
              </p>
              <p className="text-lg font-bold font-display text-primary">
                {bestScore} taps
              </p>
            </GlassCard>
          )}
          <button
            type="button"
            onClick={startGame}
            className="btn-primary px-10 flex items-center gap-2 h-12"
            data-ocid="grip-start-btn"
          >
            <Play className="w-4 h-4" /> Start
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Games Hub ───────────────────────────────────────────────────────────────

export default function GamesPage() {
  const navigate = useNavigate();
  const [activeGame, setActiveGame] = useState<GameType | null>(null);
  const game = GAMES.find((g) => g.id === activeGame);

  if (activeGame && game) {
    return (
      <div
        className="min-h-dvh pb-24"
        style={{
          background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)",
        }}
        data-ocid="game-detail"
      >
        <div className="flex items-center gap-3 px-4 pt-safe pt-6 pb-4">
          <button
            type="button"
            onClick={() => setActiveGame(null)}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90"
            style={{ background: "rgba(255,255,255,0.06)" }}
            aria-label="Go back"
          >
            <ArrowLeft className="w-4 h-4 text-muted-foreground" />
          </button>
          <h1 className="text-xl font-bold font-display text-foreground">
            {game.emoji} {game.name}
          </h1>
        </div>

        {/* Game header banner */}
        <div
          className="mx-4 mb-4 rounded-2xl px-4 py-3 flex items-center gap-3"
          style={{
            background: `linear-gradient(135deg, ${game.color}18, ${game.color}08)`,
            border: `1px solid ${game.color}30`,
          }}
        >
          <span
            className="text-2xl animate-float"
            style={{ display: "inline-block" }}
          >
            {game.emoji}
          </span>
          <p className="text-sm font-body text-muted-foreground">{game.desc}</p>
        </div>

        <div className="px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGame}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeGame === "breathing" && <BreathingGame />}
              {activeGame === "eye_test" && <EyeTestGame />}
              {activeGame === "grip" && <GripTestGame />}
              {activeGame === "ear_test" && <EarTestGame />}
            </motion.div>
          </AnimatePresence>
        </div>

        <BottomNav />
      </div>
    );
  }

  return (
    <div
      className="min-h-dvh pb-24"
      style={{
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)",
      }}
      data-ocid="games-page"
    >
      <div className="flex items-center gap-3 px-4 pt-safe pt-6 pb-4">
        <button
          type="button"
          onClick={() => navigate({ to: ROUTES.HOME })}
          className="w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90"
          style={{ background: "rgba(255,255,255,0.06)" }}
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4 text-muted-foreground" />
        </button>
        <div>
          <h1 className="text-xl font-bold font-display text-foreground flex items-center gap-2">
            Health Games
            <span className="animate-float" style={{ display: "inline-block" }}>
              🎮
            </span>
          </h1>
          <p className="text-xs text-muted-foreground font-body">
            Train your senses daily
          </p>
        </div>
      </div>

      <div className="px-4">
        {/* Games grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {GAMES.map(({ id, name, emoji, desc, color }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <button
                type="button"
                onClick={() => setActiveGame(id)}
                className="w-full glass-card glass-card-hover p-4 flex flex-col items-center gap-3 transition-all active:scale-95"
                data-ocid={`game-card-${id}`}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                  style={{
                    background: `${color}18`,
                    border: `1px solid ${color}30`,
                    boxShadow: `0 0 16px ${color}20`,
                  }}
                >
                  <span
                    className="animate-float"
                    style={{ display: "inline-block" }}
                  >
                    {emoji}
                  </span>
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold font-display text-foreground">
                    {name}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-body mt-0.5">
                    {desc}
                  </p>
                </div>
                <div
                  className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium font-display"
                  style={{
                    background: `${color}18`,
                    color,
                    border: `1px solid ${color}30`,
                  }}
                >
                  <Play className="w-2.5 h-2.5" /> Play
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Tips section */}
        <div
          className="rounded-2xl p-4 flex items-start gap-3"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <span className="text-xl flex-shrink-0">💡</span>
          <div>
            <p className="text-sm font-semibold font-display text-foreground">
              Daily Tip
            </p>
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              Play at least 2 games daily to earn bonus XP and track your
              sensory health improvement over time.
            </p>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
