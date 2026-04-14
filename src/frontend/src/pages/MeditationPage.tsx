import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Pause, Play, RotateCcw, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { BottomNav } from "../components/BottomNav";
import { GlassCard } from "../components/GlassCard";
import { meditationApi } from "../lib/api";
import { BREATHING_PATTERNS, ROUTES } from "../lib/constants";
import { formatDuration } from "../lib/utils/date";
import type {
  BreathingPhase,
  MeditationSession,
  MeditationType,
} from "../types";

const SESSION_TYPES: {
  type: MeditationType;
  label: string;
  emoji: string;
  duration: number;
  desc: string;
  frequency: string;
  color: string;
  pattern: keyof typeof BREATHING_PATTERNS;
}[] = [
  {
    type: "focus",
    label: "Deep Focus",
    emoji: "🎯",
    duration: 10,
    desc: "Sharpen your concentration",
    frequency: "432Hz Focus",
    color: "oklch(0.62 0.22 270)",
    pattern: "energize",
  },
  {
    type: "sleep",
    label: "Sleep Well",
    emoji: "🌙",
    duration: 15,
    desc: "Calm your mind for sleep",
    frequency: "528Hz Calm",
    color: "oklch(0.55 0.18 240)",
    pattern: "calm",
  },
  {
    type: "anxiety_relief",
    label: "Anxiety Relief",
    emoji: "🌊",
    duration: 8,
    desc: "Release tension and stress",
    frequency: "528Hz Calm",
    color: "oklch(0.68 0.21 188)",
    pattern: "box",
  },
  {
    type: "breathing",
    label: "4-7-8 Breathwork",
    emoji: "🫁",
    duration: 5,
    desc: "Reset your nervous system",
    frequency: "639Hz Heart",
    color: "oklch(0.64 0.18 150)",
    pattern: "calm",
  },
  {
    type: "body_scan",
    label: "Body Scan",
    emoji: "🧘",
    duration: 12,
    desc: "Full body relaxation",
    frequency: "528Hz Calm",
    color: "oklch(0.62 0.22 270)",
    pattern: "box",
  },
];

const PHASE_GUIDANCE: Record<string, string> = {
  inhale: "Breathe in slowly through your nose…",
  hold: "Hold gently, stay relaxed…",
  exhale: "Release slowly through your mouth…",
  rest: "Rest in stillness…",
};

function CircularProgress({
  progress,
  color,
}: { progress: number; color: string }) {
  const radius = 110;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);
  return (
    <svg
      width={260}
      height={260}
      viewBox="0 0 260 260"
      className="absolute inset-0 rotate-[-90deg]"
      aria-hidden="true"
    >
      <circle
        cx={130}
        cy={130}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth={6}
      />
      <circle
        cx={130}
        cy={130}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={6}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{
          transition: "stroke-dashoffset 1s linear",
          filter: `drop-shadow(0 0 6px ${color})`,
        }}
      />
    </svg>
  );
}

function BreathingOrb({
  phase,
  isRunning,
  color,
}: {
  phase: BreathingPhase;
  isRunning: boolean;
  color: string;
}) {
  const scale = !isRunning
    ? "scale(1)"
    : phase.phase === "inhale"
      ? "scale(1.28)"
      : phase.phase === "hold"
        ? "scale(1.28)"
        : "scale(0.82)";
  const dur =
    phase.phase === "inhale" || phase.phase === "exhale"
      ? `${phase.durationSeconds}s`
      : "0.4s";
  return (
    <div
      className="w-36 h-36 rounded-full"
      style={{
        background: `radial-gradient(circle at 35% 30%, rgba(220,200,255,0.9), ${color} 40%, rgba(20,10,50,0.95))`,
        boxShadow: `0 0 50px ${color}70, 0 0 90px ${color}25`,
        transform: scale,
        transition: `transform ${dur} ease-in-out`,
      }}
    />
  );
}

export default function MeditationPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const principalId = identity?.getPrincipal().toString() ?? "guest";

  const [selectedType, setSelectedType] = useState<MeditationType | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [phaseElapsed, setPhaseElapsed] = useState(0);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [sessions, setSessions] = useState<MeditationSession[]>(() =>
    meditationApi.getSessions(principalId).slice(0, 5),
  );

  const session = SESSION_TYPES.find((s) => s.type === selectedType);
  const totalSeconds = (session?.duration ?? 10) * 60;
  const phases: BreathingPhase[] =
    BREATHING_PATTERNS[session?.pattern ?? "calm"];
  const currentPhase = phases[phaseIndex % phases.length];

  const tick = useCallback(() => {
    setElapsed((e) => {
      if (e >= totalSeconds - 1) {
        setIsRunning(false);
        setCompleted(true);
        if (session) {
          const newSession: MeditationSession = {
            id: Date.now().toString(),
            type: session.type,
            durationMinutes: session.duration,
            completedAt: new Date().toISOString(),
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

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(tick, 1000);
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

  // ── Session active view ───────────────────────────────────────────
  if (selectedType && session) {
    return (
      <div
        className="min-h-dvh pb-24 flex flex-col"
        style={{
          background: "linear-gradient(160deg, #0B0F1A 0%, #0D1128 100%)",
        }}
        data-ocid="meditation-session"
      >
        <div className="flex items-center justify-between px-4 pt-safe pt-6 pb-4">
          <button
            type="button"
            onClick={() => {
              reset();
              setSelectedType(null);
            }}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.06)" }}
            aria-label="Go back"
          >
            <ArrowLeft className="w-4 h-4 text-muted-foreground" />
          </button>
          <h1 className="text-xl font-bold font-display text-foreground">
            {session.emoji} {session.label}
          </h1>
          <div
            className="px-3 py-1 rounded-full text-xs font-semibold font-display"
            style={{
              background: "rgba(0,229,255,0.1)",
              color: "oklch(0.68 0.21 188)",
            }}
          >
            {session.frequency}
          </div>
        </div>

        {/* Complete screen */}
        {completed ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-6 px-6 animate-fade-up">
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center animate-pulse-glow"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                boxShadow: "0 0 40px oklch(0.62 0.22 270 / 0.5)",
              }}
            >
              <span className="text-4xl">✨</span>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold font-display text-foreground">
                Session Complete!
              </p>
              <p className="text-muted-foreground mt-1 font-body">
                {session.duration} min of {session.label}
              </p>
            </div>
            <div
              className="px-6 py-3 rounded-2xl flex items-center gap-2"
              style={{
                background: "rgba(124,77,255,0.15)",
                border: "1px solid rgba(124,77,255,0.3)",
              }}
              data-ocid="session-xp-reward"
            >
              <Star
                className="w-5 h-5"
                style={{ color: "oklch(0.72 0.16 50)" }}
              />
              <span className="font-bold font-display text-foreground">
                +5 XP Earned
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                reset();
                setSelectedType(null);
              }}
              className="btn-primary px-8"
              data-ocid="session-new-btn"
            >
              Start New Session
            </button>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center gap-8 px-4">
            {/* Breathing circle */}
            <div
              className="relative w-[260px] h-[260px] flex items-center justify-center"
              data-ocid="breathing-circle"
            >
              <CircularProgress progress={progress} color={session.color} />
              <BreathingOrb
                phase={currentPhase}
                isRunning={isRunning}
                color={session.color}
              />
            </div>

            {/* Phase label + timer */}
            <div className="text-center" data-ocid="phase-label">
              <p
                className="text-3xl font-bold font-display text-foreground animate-fade-up"
                key={`${phaseIndex}-${currentPhase.phase}`}
              >
                {currentPhase.label}
              </p>
              <p className="text-sm text-muted-foreground mt-1 font-body">
                {isRunning
                  ? (PHASE_GUIDANCE[currentPhase.phase] ?? "")
                  : "Press play to begin"}
              </p>
              <p className="text-2xl font-mono text-foreground/80 mt-3">
                {formatDuration(totalSeconds - elapsed)}
              </p>
              {/* Phase micro-progress */}
              <div
                className="mx-auto mt-3 h-1.5 w-32 rounded-full overflow-hidden"
                style={{ background: "rgba(255,255,255,0.08)" }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(phaseElapsed / currentPhase.durationSeconds) * 100}%`,
                    background: session.color,
                    transition: "width 1s linear",
                  }}
                />
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={reset}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-smooth active:scale-90"
                style={{ background: "rgba(255,255,255,0.06)" }}
                aria-label="Reset session"
                data-ocid="meditation-reset"
              >
                <RotateCcw className="w-5 h-5 text-muted-foreground" />
              </button>
              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                className="w-20 h-20 rounded-full flex items-center justify-center transition-smooth active:scale-90"
                style={{
                  background: `linear-gradient(135deg, ${session.color}, oklch(0.68 0.21 188))`,
                  boxShadow: `0 0 30px ${session.color}60`,
                }}
                aria-label={isRunning ? "Pause session" : "Start session"}
                data-ocid="meditation-play-pause"
              >
                {isRunning ? (
                  <Pause className="w-8 h-8 text-white" />
                ) : (
                  <Play className="w-8 h-8 text-white ml-1" />
                )}
              </button>
              <div className="w-12 h-12" />
            </div>
          </div>
        )}

        <BottomNav />
      </div>
    );
  }

  // ── Session selector view ──────────────────────────────────────────
  return (
    <div
      className="min-h-dvh pb-24"
      style={{
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)",
      }}
      data-ocid="meditation-page"
    >
      <div className="flex items-center gap-3 px-4 pt-safe pt-6 pb-4">
        <button
          type="button"
          onClick={() => navigate({ to: ROUTES.HOME })}
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.06)" }}
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4 text-muted-foreground" />
        </button>
        <h1 className="text-xl font-bold font-display text-foreground">
          Meditation 🧘
        </h1>
      </div>

      <div className="px-4 flex flex-col gap-4">
        {/* Hero breathing orb */}
        <GlassCard padding="lg" data-ocid="meditation-hero">
          <div className="flex flex-col items-center gap-4 py-2">
            <div
              className="w-20 h-20 rounded-full animate-breathing"
              style={{
                background:
                  "radial-gradient(circle at 35% 30%, rgba(200,180,255,0.9), oklch(0.62 0.22 270) 40%, rgba(40,20,80,0.95))",
                boxShadow: "0 0 40px oklch(0.62 0.22 270 / 0.5)",
              }}
            />
            <div className="text-center">
              <p className="text-sm font-semibold font-display text-foreground">
                Find Your Calm
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Guided breathing · Healing frequencies · Mindful sessions
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Session type chips */}
        <h2 className="text-sm font-semibold font-display text-muted-foreground uppercase tracking-wider">
          Choose Session
        </h2>
        <div className="flex flex-wrap gap-2" data-ocid="session-type-chips">
          {SESSION_TYPES.map((s) => (
            <button
              key={s.type}
              type="button"
              onClick={() => {
                reset();
                setSelectedType(s.type);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-semibold font-display transition-all active:scale-90"
              style={{
                background: "rgba(124,77,255,0.1)",
                border: "1px solid rgba(124,77,255,0.2)",
                color: "oklch(0.85 0.05 264)",
              }}
              data-ocid={`session-chip-${s.type}`}
            >
              <span>{s.emoji}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>

        {/* Session cards */}
        {SESSION_TYPES.map((s) => (
          <GlassCard
            key={s.type}
            hover
            glow="primary"
            onClick={() => {
              reset();
              setSelectedType(s.type);
            }}
            data-ocid={`meditation-session-${s.type}`}
          >
            <div className="flex items-center gap-3">
              <span
                className="text-3xl animate-breathing"
                style={{ display: "inline-block" }}
              >
                {s.emoji}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold font-display text-foreground">
                  {s.label}
                </p>
                <p className="text-xs text-muted-foreground">
                  {s.desc} · {s.duration} min
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p
                  className="text-xs font-semibold"
                  style={{ color: "oklch(0.68 0.21 188)" }}
                >
                  {s.frequency}
                </p>
              </div>
            </div>
          </GlassCard>
        ))}

        {/* Session history */}
        {sessions.length > 0 && (
          <>
            <h2 className="text-sm font-semibold font-display text-muted-foreground uppercase tracking-wider mt-1">
              Recent Sessions
            </h2>
            <GlassCard padding="md" data-ocid="session-history">
              <div className="flex flex-col gap-3">
                {sessions.map((s) => {
                  const sType = SESSION_TYPES.find((st) => st.type === s.type);
                  return (
                    <div
                      key={s.id}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <span>{sType?.emoji ?? "🧘"}</span>
                        <div>
                          <p className="text-sm font-semibold font-display text-foreground">
                            {sType?.label ?? s.type}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(s.completedAt).toLocaleDateString(
                              "en-US",
                              {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              },
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star
                          className="w-3 h-3"
                          style={{ color: "oklch(0.72 0.16 50)" }}
                        />
                        <span className="text-xs font-bold font-display text-foreground">
                          +5 XP
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
