import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  Brain,
  Droplets,
  Dumbbell,
  Flame,
  MessageCircle,
  Moon,
  Sparkles,
  Trophy,
  Utensils,
  Waves,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { GlowIcon } from "../components/AnimatedIcon";
import { BottomNav } from "../components/BottomNav";
import { GlassCard } from "../components/GlassCard";
import { StreakBadge } from "../components/StreakBadge";
import { DailyXPBadge, XPBar } from "../components/XPBar";
import { useGetProfile } from "../hooks/useProfile";
import {
  useCompleteTask,
  useDailyTasks,
  useDailyXp,
  useStreak,
  useTotalXp,
} from "../hooks/useXP";
import { ROUTES, TRIAL_DURATION_DAYS, getTimeGreeting } from "../lib/constants";

// ─── Types ─────────────────────────────────────────────────────────────────

interface XpParticle {
  id: number;
  x: number;
  y: number;
}

// ─── Data ──────────────────────────────────────────────────────────────────

const AURA_MOODS = [
  { label: "Calm & Centered", emoji: "🌊", color: "oklch(0.68 0.21 188)" },
  { label: "Focused & Sharp", emoji: "⚡", color: "oklch(0.62 0.22 270)" },
  { label: "High Energy", emoji: "🔥", color: "oklch(0.72 0.22 45)" },
  { label: "Radiant & Glowing", emoji: "✨", color: "oklch(0.75 0.18 100)" },
];

const DAILY_QUOTES = [
  {
    text: "Every day is a chance to become a better version of yourself.",
    author: "Aura AI",
  },
  {
    text: "Small consistent actions build extraordinary results over time.",
    author: "James Clear",
  },
  {
    text: "Your body is your most powerful machine. Fuel it wisely.",
    author: "Aura AI",
  },
  {
    text: "The mind is everything. What you think, you become.",
    author: "Buddha",
  },
  {
    text: "Discipline is choosing between what you want now and what you want most.",
    author: "Abraham Lincoln",
  },
  {
    text: "Take care of your body. It's the only place you have to live.",
    author: "Jim Rohn",
  },
  {
    text: "You are one decision away from a completely different life.",
    author: "Mel Robbins",
  },
];

const FEATURE_GRID = [
  {
    route: ROUTES.SKIN,
    label: "Skin AI",
    icon: Sparkles,
    animation: "pulse-glow" as const,
    color: "primary" as const,
  },
  {
    route: ROUTES.HAIR,
    label: "Hair AI",
    icon: Waves,
    animation: "wave" as const,
    color: "accent" as const,
  },
  {
    route: ROUTES.FITNESS,
    label: "Fitness",
    icon: Dumbbell,
    animation: "breathing" as const,
    color: "primary" as const,
  },
  {
    route: ROUTES.MEDITATION,
    label: "Meditate",
    icon: Brain,
    animation: "breathing" as const,
    color: "accent" as const,
  },
  {
    route: ROUTES.WATER,
    label: "Hydration",
    icon: Droplets,
    animation: "wave" as const,
    color: "accent" as const,
  },
  {
    route: ROUTES.HEALTH,
    label: "Health",
    icon: Moon,
    animation: "pulse-glow" as const,
    color: "primary" as const,
  },
  {
    route: ROUTES.CONTENT,
    label: "Wisdom",
    icon: Utensils,
    animation: "float" as const,
    color: "primary" as const,
  },
  {
    route: ROUTES.LEADERBOARD,
    label: "Ranks",
    icon: Trophy,
    animation: "streak-pulse" as const,
    color: "accent" as const,
  },
];

// ─── Stat Card data ────────────────────────────────────────────────────────

interface StatItem {
  key: string;
  label: string;
  icon: string;
  unit: string;
  goal: number;
  storageKey: string;
  color: string;
  glowColor: string;
  route: string;
}

const STAT_ITEMS: StatItem[] = [
  {
    key: "water",
    label: "Water",
    icon: "💧",
    unit: "ml",
    goal: 2500,
    storageKey: "auraflow_water",
    color: "oklch(0.68 0.21 188)",
    glowColor: "rgba(0,229,255,0.25)",
    route: ROUTES.WATER,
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
    route: ROUTES.FITNESS,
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
    route: ROUTES.HEALTH,
  },
  {
    key: "calories",
    label: "Calories",
    icon: "🍽️",
    unit: "kcal",
    goal: 2000,
    storageKey: "auraflow_calories",
    color: "oklch(0.72 0.22 45)",
    glowColor: "rgba(255,160,0,0.25)",
    route: ROUTES.HEALTH,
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
    route: ROUTES.MEDITATION,
  },
];

// ─── Helpers ───────────────────────────────────────────────────────────────

function getTodayKey(): string {
  return new Date().toISOString().split("T")[0];
}

function loadStatValue(storageKey: string, principalId: string): number {
  try {
    const raw = localStorage.getItem(
      `${storageKey}_${principalId}_${getTodayKey()}`,
    );
    return raw ? Number(raw) : 0;
  } catch {
    return 0;
  }
}

function getTrialDaysRemaining(trialStartDate?: string): number {
  if (!trialStartDate) return TRIAL_DURATION_DAYS;
  const start = new Date(trialStartDate).getTime();
  const elapsed = Math.floor((Date.now() - start) / (1000 * 60 * 60 * 24));
  return Math.max(0, TRIAL_DURATION_DAYS - elapsed);
}

function getDailyQuote(): { text: string; author: string } {
  const dayOfYear = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  return DAILY_QUOTES[dayOfYear % DAILY_QUOTES.length];
}

function getDailyMood(): { label: string; emoji: string; color: string } {
  const dayOfYear = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  return AURA_MOODS[dayOfYear % AURA_MOODS.length];
}

// ─── Sub-components ────────────────────────────────────────────────────────

function XpParticleEffect({ particles }: { particles: XpParticle[] }) {
  return (
    <>
      {particles.map((p) => (
        <div
          key={p.id}
          className="pointer-events-none fixed z-50 font-bold font-display text-sm animate-fade-up select-none"
          style={{
            left: p.x,
            top: p.y,
            color: "oklch(0.65 0.19 45)",
            textShadow: "0 0 12px oklch(0.65 0.19 45 / 0.8)",
          }}
        >
          +5 XP ⭐
        </div>
      ))}
    </>
  );
}

function StatCard({ stat, value }: { stat: StatItem; value: number }) {
  const pct = Math.min(100, Math.round((value / stat.goal) * 100));
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate({ to: stat.route })}
      className="flex-shrink-0 w-32 rounded-2xl p-3 text-left transition-all active:scale-95"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
      data-ocid={`stat-card-${stat.key}`}
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center mb-2 text-xl"
        style={{
          background: stat.glowColor,
          boxShadow: `0 0 10px ${stat.glowColor}`,
        }}
      >
        <span className="animate-breathing" style={{ display: "inline-block" }}>
          {stat.icon}
        </span>
      </div>
      <p className="text-[11px] text-muted-foreground font-body mb-0.5">
        {stat.label}
      </p>
      <p
        className="text-sm font-bold font-display"
        style={{ color: stat.color }}
      >
        {value}
        <span className="text-[10px] font-normal text-muted-foreground ml-0.5">
          {stat.unit}
        </span>
      </p>
      {/* Progress bar */}
      <div className="mt-2 h-1 rounded-full bg-muted/40 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${pct}%`,
            background: stat.color,
            boxShadow: `0 0 6px ${stat.color}`,
          }}
        />
      </div>
      <p className="text-[10px] text-muted-foreground/60 mt-1">
        {pct}% of goal
      </p>
    </button>
  );
}

function TrialBanner({ daysRemaining }: { daysRemaining: number }) {
  const navigate = useNavigate();
  const isUrgent = daysRemaining <= 7;
  const isExpired = daysRemaining <= 0;

  return (
    <button
      type="button"
      onClick={() => navigate({ to: ROUTES.PREMIUM })}
      className="w-full text-left rounded-2xl p-3.5 transition-all active:scale-[0.98]"
      style={{
        background: isUrgent
          ? "linear-gradient(135deg, rgba(255,60,60,0.15) 0%, rgba(255,120,0,0.15) 100%)"
          : "linear-gradient(135deg, rgba(124,77,255,0.12) 0%, rgba(0,229,255,0.08) 100%)",
        border: `1px solid ${isUrgent ? "rgba(255,80,0,0.3)" : "rgba(124,77,255,0.2)"}`,
        boxShadow: isUrgent ? "0 0 16px rgba(255,80,0,0.1)" : "none",
      }}
      data-ocid="trial-banner"
    >
      <div className="flex items-center gap-2.5">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 animate-pulse-glow"
          style={{
            background: isUrgent
              ? "rgba(255,80,0,0.2)"
              : "rgba(124,77,255,0.2)",
          }}
        >
          <Zap
            className="w-4 h-4"
            style={{ color: isUrgent ? "#ff8000" : "oklch(0.62 0.22 270)" }}
          />
        </div>
        <div className="min-w-0 flex-1">
          {isExpired ? (
            <>
              <p
                className="text-xs font-bold font-display"
                style={{ color: "#ff6040" }}
              >
                Trial Expired — Unlock Premium
              </p>
              <p className="text-[10px] text-muted-foreground">
                Continue your journey with AI features
              </p>
            </>
          ) : (
            <>
              <p
                className="text-xs font-bold font-display"
                style={{ color: isUrgent ? "#ff8000" : "oklch(0.62 0.22 270)" }}
              >
                {isUrgent
                  ? `⚠️ Only ${daysRemaining} days left in your trial`
                  : `${daysRemaining} days remaining in free trial`}
              </p>
              <p className="text-[10px] text-muted-foreground">
                {isUrgent
                  ? "Upgrade now to keep all AI features"
                  : "Tap to explore Premium — ₹99/month or 150 XP/week"}
              </p>
            </>
          )}
        </div>
        <span className="text-muted-foreground text-base flex-shrink-0">›</span>
      </div>
    </button>
  );
}

function DailyQuoteCard() {
  const quote = getDailyQuote();
  return (
    <div
      className="rounded-2xl p-4 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, rgba(124,77,255,0.08) 0%, rgba(0,229,255,0.06) 100%)",
        border: "1px solid rgba(0,229,255,0.12)",
      }}
    >
      <div
        className="absolute -top-4 -right-4 w-16 h-16 rounded-full animate-pulse-glow"
        style={{
          background:
            "radial-gradient(circle, rgba(0,229,255,0.12) 0%, transparent 70%)",
        }}
      />
      <p className="text-[11px] text-accent font-body mb-2 uppercase tracking-widest font-medium">
        Daily Wisdom ✨
      </p>
      <p className="text-sm text-foreground font-body leading-relaxed italic relative z-10">
        "{quote.text}"
      </p>
      <p className="text-[11px] text-muted-foreground mt-2 font-display font-medium">
        — {quote.author}
      </p>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────

export default function HomePage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: profile } = useGetProfile();
  const { data: xpData } = useDailyXp();
  const totalXp = useTotalXp();
  const streak = useStreak();
  const tasks = useDailyTasks();
  const { mutateAsync: completeTask } = useCompleteTask();
  const { text: greetingText, emoji: greetingEmoji } = getTimeGreeting();

  const [particles, setParticles] = useState<XpParticle[]>([]);
  const particleIdRef = useRef(0);
  const mood = getDailyMood();

  const principalId = identity?.getPrincipal().toString() ?? "";
  const displayName =
    profile?.displayName ??
    identity?.getPrincipal().toString().slice(0, 8) ??
    "Champion";
  const earnedXp = xpData?.totalXp ?? 0;
  const trialDays = getTrialDaysRemaining(profile?.trialStartDate);

  // Load stat values from localStorage
  const [statValues, setStatValues] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!principalId) return;
    const values: Record<string, number> = {};
    for (const s of STAT_ITEMS) {
      values[s.key] = loadStatValue(s.storageKey, principalId);
    }
    setStatValues(values);
  }, [principalId]);

  const handleCompleteTask = useCallback(
    async (taskId: string, e: React.MouseEvent) => {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const id = ++particleIdRef.current;
      const particle: XpParticle = {
        id,
        x: rect.left + rect.width / 2 - 30,
        y: rect.top - 10,
      };
      setParticles((prev) => [...prev, particle]);
      setTimeout(
        () => setParticles((prev) => prev.filter((p) => p.id !== id)),
        1200,
      );

      await completeTask(taskId);
    },
    [completeTask],
  );

  return (
    <>
      <XpParticleEffect particles={particles} />
      <div
        className="min-h-dvh pb-28 scrollbar-none overflow-x-hidden"
        style={{
          background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)",
        }}
        data-ocid="home-page"
      >
        {/* ─── Header ─────────────────────────────────────── */}
        <div className="px-4 pt-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground font-body">
                {greetingText} {greetingEmoji}
              </p>
              <h1 className="text-xl font-bold font-display text-foreground truncate">
                {displayName}
              </h1>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <StreakBadge streak={streak} size="sm" />
              <button
                type="button"
                onClick={() => navigate({ to: ROUTES.PROFILE })}
                className="w-11 h-11 rounded-full border-2 overflow-hidden flex items-center justify-center transition-all hover:scale-105"
                style={{
                  background: "rgba(124,77,255,0.15)",
                  borderColor: "rgba(124,77,255,0.4)",
                  boxShadow: "0 0 14px rgba(124,77,255,0.3)",
                }}
                aria-label="Go to profile"
                data-ocid="home-profile-avatar"
              >
                {profile?.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span
                    className="text-lg animate-pulse-glow"
                    style={{ display: "inline-block" }}
                  >
                    {displayName.charAt(0).toUpperCase()}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* XP Bar */}
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <XPBar totalXp={totalXp} />
            </div>
            <DailyXPBadge earned={earnedXp} />
          </div>
        </div>

        {/* ─── Today's Aura Card ──────────────────────────── */}
        <div className="px-4 mb-4">
          <div
            className="relative overflow-hidden rounded-3xl p-5 animate-float"
            style={{
              background: `linear-gradient(135deg, oklch(0.62 0.22 270 / 0.22) 0%, ${mood.color}22 100%)`,
              border: `1px solid ${mood.color}44`,
              boxShadow: `0 0 32px ${mood.color}18, 0 8px 32px rgba(0,0,0,0.4)`,
            }}
            data-ocid="aura-card"
          >
            {/* Glow blobs */}
            <div
              className="absolute -top-10 -right-10 w-36 h-36 rounded-full animate-pulse-glow pointer-events-none"
              style={{
                background: `radial-gradient(circle, ${mood.color}28 0%, transparent 70%)`,
              }}
            />
            <div
              className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full animate-breathing pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.62 0.22 270 / 0.12) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[10px] text-muted-foreground font-body mb-1 uppercase tracking-widest">
                  Today's Aura
                </p>
                <p className="text-[22px] font-bold font-display text-foreground mb-0.5 leading-tight">
                  {mood.emoji} {mood.label}
                </p>
                <p className="text-xs text-muted-foreground font-body mb-4">
                  {tasks.filter((t) => t.completed).length}/{tasks.length} tasks
                  completed today
                </p>
                <button
                  type="button"
                  onClick={() => navigate({ to: ROUTES.MEDITATION })}
                  className="btn-primary px-5 text-sm h-10 inline-flex items-center gap-1.5"
                  style={{
                    height: "40px",
                    boxShadow: `0 0 20px ${mood.color}44`,
                  }}
                  data-ocid="start-session-btn"
                >
                  <Flame className="w-3.5 h-3.5" />
                  Start Session
                </button>
              </div>
              {/* Animated orb */}
              <div className="flex-shrink-0 mt-1">
                <div
                  className="w-16 h-16 rounded-full animate-breathing"
                  style={{
                    background: `radial-gradient(circle at 35% 30%, rgba(220,200,255,0.85), ${mood.color} 45%, rgba(20,10,40,0.9))`,
                    boxShadow: `0 0 28px ${mood.color}70`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ─── Stats Scroll ───────────────────────────────── */}
        <div className="mb-4">
          <div className="px-4 mb-2.5 flex items-center justify-between">
            <h2 className="text-xs font-semibold font-display text-muted-foreground uppercase tracking-wider">
              Today's Stats
            </h2>
            <button
              type="button"
              onClick={() => navigate({ to: ROUTES.HEALTH })}
              className="text-[10px] text-accent font-body"
            >
              View all →
            </button>
          </div>
          <div
            className="flex gap-2.5 overflow-x-auto scrollbar-none px-4 pb-1"
            data-ocid="stats-scroll"
          >
            {STAT_ITEMS.map((stat) => (
              <StatCard
                key={stat.key}
                stat={stat}
                value={statValues[stat.key] ?? 0}
              />
            ))}
          </div>
        </div>

        {/* ─── Feature Grid ───────────────────────────────── */}
        <div className="px-4 mb-4">
          <h2 className="text-xs font-semibold font-display text-muted-foreground uppercase tracking-wider mb-3">
            Your Tools
          </h2>
          <div className="grid grid-cols-4 gap-2">
            {FEATURE_GRID.map(
              ({ route, label, icon: Icon, animation, color }) => (
                <button
                  key={route}
                  type="button"
                  onClick={() => navigate({ to: route })}
                  className="flex flex-col items-center gap-1.5 p-2.5 rounded-2xl transition-all active:scale-95 hover:bg-white/[0.06]"
                  style={{
                    background: "rgba(255,255,255,0.035)",
                    border: "1px solid rgba(255,255,255,0.065)",
                  }}
                  data-ocid={`feature-${label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  <GlowIcon
                    animation={animation}
                    size="sm"
                    variant={color === "primary" ? "primary" : "accent"}
                  >
                    <Icon
                      className="w-4 h-4"
                      style={{
                        color:
                          color === "primary"
                            ? "oklch(0.62 0.22 270)"
                            : "oklch(0.68 0.21 188)",
                      }}
                    />
                  </GlowIcon>
                  <span className="text-[10px] text-muted-foreground font-body leading-tight text-center">
                    {label}
                  </span>
                </button>
              ),
            )}
          </div>
        </div>

        {/* ─── AI Chat CTA ────────────────────────────────── */}
        <div className="px-4 mb-4">
          <GlassCard
            hover
            glow="accent"
            onClick={() => navigate({ to: ROUTES.CHAT })}
            data-ocid="ai-chat-cta"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center animate-breathing"
                style={{
                  background: "rgba(0,229,255,0.12)",
                  border: "1px solid rgba(0,229,255,0.22)",
                }}
              >
                <MessageCircle
                  className="w-5 h-5"
                  style={{ color: "oklch(0.68 0.21 188)" }}
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold font-display text-foreground">
                  Talk to Aura AI
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  Your calm guide is here 🌊
                </p>
              </div>
              <span className="text-muted-foreground text-lg flex-shrink-0">
                ›
              </span>
            </div>
          </GlassCard>
        </div>

        {/* ─── Daily Tasks ────────────────────────────────── */}
        <div className="px-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-semibold font-display text-muted-foreground uppercase tracking-wider">
              Daily Tasks
            </h2>
            <span
              className="text-[10px] font-bold font-display"
              style={{ color: "oklch(0.68 0.21 188)" }}
            >
              {tasks.filter((t) => t.completed).length}/{tasks.length} done
            </span>
          </div>

          {/* Overall progress */}
          <div className="h-1.5 rounded-full bg-muted/30 overflow-hidden mb-3">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${tasks.length > 0 ? (tasks.filter((t) => t.completed).length / tasks.length) * 100 : 0}%`,
                background:
                  "linear-gradient(90deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                boxShadow: "0 0 8px oklch(0.62 0.22 270 / 0.5)",
              }}
            />
          </div>

          <div className="flex flex-col gap-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={cn(
                  "relative rounded-2xl transition-all duration-300",
                  task.completed ? "opacity-70" : "",
                )}
                onClick={
                  task.completed
                    ? undefined
                    : (e) => handleCompleteTask(task.id, e)
                }
                onKeyDown={
                  task.completed
                    ? undefined
                    : (e) => {
                        if (e.key === "Enter" || e.key === " ")
                          handleCompleteTask(
                            task.id,
                            e as unknown as React.MouseEvent,
                          );
                      }
                }
                role={task.completed ? undefined : "button"}
                tabIndex={task.completed ? undefined : 0}
              >
                <GlassCard
                  padding="sm"
                  hover={!task.completed}
                  data-ocid={`task-${task.id}`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "text-xl transition-all",
                        task.completed
                          ? "grayscale opacity-60"
                          : "animate-pulse-glow",
                      )}
                      style={{ display: "inline-block" }}
                    >
                      {task.icon}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p
                        className={cn(
                          "text-sm font-medium font-body truncate transition-all",
                          task.completed
                            ? "line-through text-muted-foreground"
                            : "text-foreground",
                        )}
                      >
                        {task.label}
                      </p>
                    </div>
                    <div className="flex-shrink-0 flex items-center gap-2">
                      <span
                        className="text-xs font-bold font-display"
                        style={{
                          color: task.completed
                            ? "oklch(0.58 0.18 140)"
                            : "oklch(0.65 0.19 45)",
                        }}
                      >
                        +{task.xpReward} XP
                      </span>
                      {/* Checkbox */}
                      <div
                        className={cn(
                          "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                          task.completed
                            ? "border-transparent scale-110"
                            : "border-primary/40",
                        )}
                        style={
                          task.completed
                            ? {
                                background:
                                  "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                                boxShadow: "0 0 8px oklch(0.62 0.22 270 / 0.5)",
                              }
                            : {}
                        }
                      >
                        {task.completed && (
                          <span className="text-[11px] text-white font-bold">
                            ✓
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Trial Banner ───────────────────────────────── */}
        <div className="px-4 mb-4">
          <TrialBanner daysRemaining={trialDays} />
        </div>

        {/* ─── Leaderboard Teaser ─────────────────────────── */}
        <div className="px-4 mb-4">
          <GlassCard
            hover
            glow="primary"
            onClick={() => navigate({ to: ROUTES.LEADERBOARD })}
            data-ocid="leaderboard-cta"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center animate-streak-pulse"
                style={{
                  background: "rgba(124,77,255,0.15)",
                  border: "1px solid rgba(124,77,255,0.25)",
                }}
              >
                <Trophy
                  className="w-5 h-5"
                  style={{ color: "oklch(0.62 0.22 270)" }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold font-display text-foreground">
                  Weekly Leaderboard
                </p>
                <p className="text-xs text-muted-foreground">
                  See how you rank globally 🌍
                </p>
              </div>
              <div
                className="flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-bold font-display"
                style={{
                  background: "rgba(124,77,255,0.2)",
                  color: "oklch(0.62 0.22 270)",
                }}
              >
                Top 50
              </div>
            </div>
          </GlassCard>
        </div>

        {/* ─── Daily Quote ────────────────────────────────── */}
        <div className="px-4 mb-4">
          <DailyQuoteCard />
        </div>

        {/* ─── Footer spacer ──────────────────────────────── */}
        <div className="h-4" />

        <BottomNav />
      </div>
    </>
  );
}
