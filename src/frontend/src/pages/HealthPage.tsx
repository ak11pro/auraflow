import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Brain,
  Flame,
  Heart,
  Moon,
  TrendingUp,
  Utensils,
} from "lucide-react";
import { useEffect, useState } from "react";
import { GlowIcon } from "../components/AnimatedIcon";
import { BottomNav } from "../components/BottomNav";
import { GlassCard } from "../components/GlassCard";
import { healthApi } from "../lib/api";
import { MOOD_EMOJIS, MOOD_LABELS, ROUTES } from "../lib/constants";
import type { HealthLog, MoodLevel } from "../types";

const TODAY = new Date().toISOString().split("T")[0];

const WEEKLY_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function getMoodColor(mood: MoodLevel): string {
  const map: Record<number, string> = {
    1: "oklch(0.55 0.22 25)",
    2: "oklch(0.65 0.16 45)",
    3: "oklch(0.72 0.14 120)",
    4: "oklch(0.68 0.21 188)",
    5: "oklch(0.62 0.22 270)",
  };
  return map[mood] ?? "rgba(255,255,255,0.3)";
}

const AI_HEALTH_TIPS: Record<string, string[]> = {
  low_calories: [
    "Your calorie intake looks low today. Ensure you're fueling your body adequately — skipping nutrition slows metabolism. 🍽️",
    "Under 1200 calories may leave you fatigued. Try adding a protein-rich snack to hit your maintenance target. 💪",
  ],
  good_calories: [
    "Great nutrition today! Pair it with hydration and 7–8h sleep for maximum recovery. ✨",
    "Solid calorie intake. Focus on the quality — lean protein, complex carbs, healthy fats. 🥗",
  ],
  low_sleep: [
    "You slept under 7 hours. Even one night of poor sleep raises cortisol by 37%. Aim for 8 hours tonight. 😴",
    "Sleep debt accumulates fast. Try a 10-min wind-down routine: no screens, dim lights, breathing exercise. 🌙",
  ],
  good_sleep: [
    "Excellent sleep! This is when growth hormone is released and memories are consolidated. Keep it up. 🌟",
    "8 hours of sleep = better skin, sharper focus, stronger immune system. You're doing it right. 💫",
  ],
  low_mood: [
    "Feeling down? Take 3 slow breaths. 'I am healing and growing stronger.' 🌊 A 5-minute walk helps too.",
    "Low mood often signals that your body needs something — rest, water, or connection. Check in with yourself gently. ✨",
  ],
  high_mood: [
    "High energy today! Ride this wave — tackle a workout, a creative task, or something you've been putting off. 🔥",
    "Your aura is strong today 🌟. Keep the streak going — consistency builds identity.",
  ],
};

function getTip(log: HealthLog | null): string {
  if (!log)
    return "Log today's health data to get your personalized AI tip. 💡";
  const tips: string[] = [];
  if (log.caloriesIn < 1200) tips.push(...AI_HEALTH_TIPS.low_calories);
  else tips.push(...AI_HEALTH_TIPS.good_calories);
  if (log.sleepHours < 7) tips.push(...AI_HEALTH_TIPS.low_sleep);
  else tips.push(...AI_HEALTH_TIPS.good_sleep);
  if (log.mood && log.mood <= 2) tips.push(...AI_HEALTH_TIPS.low_mood);
  else if (log.mood && log.mood >= 4) tips.push(...AI_HEALTH_TIPS.high_mood);
  return (
    tips[Math.floor(Math.random() * tips.length)] ??
    "Stay consistent — every small action compounds. 💪"
  );
}

export default function HealthPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const principalId = identity?.getPrincipal().toString() ?? "guest";

  const [calories, setCalories] = useState("");
  const [sleepHours, setSleepHours] = useState("");
  const [sleepTime, setSleepTime] = useState("");
  const [selectedMood, setSelectedMood] = useState<MoodLevel | null>(null);
  const [note, setNote] = useState("");
  const [todayLog, setTodayLog] = useState<HealthLog | null>(() =>
    healthApi.getToday(principalId),
  );
  const [weekLogs, setWeekLogs] = useState<HealthLog[]>(() =>
    healthApi.getLogs(principalId).slice(0, 7),
  );
  const [saved, setSaved] = useState(false);

  // Prefill if log exists
  useEffect(() => {
    if (todayLog) {
      setCalories(todayLog.caloriesIn.toString());
      setSleepHours(todayLog.sleepHours.toString());
      if (todayLog.mood) setSelectedMood(todayLog.mood);
    }
  }, [todayLog]);

  function handleSave() {
    const log: HealthLog = {
      date: TODAY,
      caloriesIn: Number(calories) || 0,
      caloriesOut: 0,
      sleepHours: Number(sleepHours) || 0,
      sleepStart: sleepTime || undefined,
      mood: selectedMood ?? undefined,
    };
    healthApi.saveLog(principalId, log);
    setTodayLog(log);
    setWeekLogs(healthApi.getLogs(principalId).slice(0, 7));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const aiTip = getTip(todayLog);

  // Weekly chart data
  const maxCalories = Math.max(...weekLogs.map((l) => l.caloriesIn), 2500);
  const maxSleep = 10;

  // Stats summary cards
  const STATS = [
    {
      label: "Calories",
      value: todayLog?.caloriesIn ?? 0,
      unit: "kcal",
      icon: Utensils,
      color: "accent" as const,
      maxVal: 2500,
    },
    {
      label: "Sleep",
      value: todayLog?.sleepHours ?? 0,
      unit: "hrs",
      icon: Moon,
      color: "primary" as const,
      maxVal: 10,
    },
    {
      label: "Mood",
      value: todayLog?.mood ?? 0,
      unit: todayLog?.mood ? MOOD_LABELS[todayLog.mood] : "—",
      icon: Heart,
      color: "primary" as const,
      maxVal: 5,
    },
    {
      label: "Streak",
      value: weekLogs.filter((l) => l.caloriesIn > 0).length,
      unit: "days",
      icon: Flame,
      color: "accent" as const,
      maxVal: 7,
    },
  ];

  return (
    <div
      className="min-h-dvh pb-24"
      style={{
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)",
      }}
      data-ocid="health-page"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-safe pt-6 pb-4">
        <button
          type="button"
          onClick={() => navigate({ to: ROUTES.HOME })}
          className="w-8 h-8 rounded-full flex items-center justify-center transition-smooth active:scale-90"
          style={{ background: "rgba(255,255,255,0.06)" }}
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4 text-muted-foreground" />
        </button>
        <h1 className="text-xl font-bold font-display text-foreground flex items-center gap-2">
          <Heart
            className="w-5 h-5 animate-pulse-glow"
            style={{ color: "oklch(0.62 0.22 270)" }}
          />
          Health Overview
        </h1>
      </div>

      <div className="px-4 flex flex-col gap-4">
        {/* Daily Summary cards */}
        <div className="grid grid-cols-2 gap-3" data-ocid="health-stats-grid">
          {STATS.map(({ label, value, unit, icon: Icon, color }) => (
            <GlassCard key={label} padding="md" hover glow={color}>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <GlowIcon animation="pulse-glow" size="sm" variant={color}>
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
                  <span
                    className="text-xl"
                    style={
                      label === "Mood" && value > 0
                        ? { display: "inline-block" }
                        : { display: "none" }
                    }
                  >
                    {label === "Mood" && value > 0
                      ? MOOD_EMOJIS[value as MoodLevel]
                      : null}
                  </span>
                </div>
                <div>
                  <p className="text-2xl font-bold font-display text-foreground">
                    {label === "Mood" ? (value > 0 ? value : "—") : value}
                  </p>
                  <p className="text-xs text-muted-foreground font-body">
                    {unit} · {label}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Daily Log Form */}
        <GlassCard padding="md" data-ocid="health-log-form">
          <p className="text-sm font-semibold font-display text-foreground mb-4">
            Log Today's Health
          </p>

          {/* Calories & Sleep in 2-col */}
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="calories-input"
                className="text-xs text-muted-foreground font-body flex items-center gap-1"
              >
                <Utensils className="w-3 h-3" />
                Calories (kcal)
              </label>
              <input
                id="calories-input"
                type="number"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                placeholder="e.g. 2000"
                className="px-3 py-2.5 rounded-xl text-sm text-foreground font-body outline-none"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
                data-ocid="health-calories-input"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="sleep-hours-input"
                className="text-xs text-muted-foreground font-body flex items-center gap-1"
              >
                <Moon className="w-3 h-3" />
                Sleep (hours)
              </label>
              <input
                id="sleep-hours-input"
                type="number"
                value={sleepHours}
                onChange={(e) => setSleepHours(e.target.value)}
                placeholder="e.g. 8"
                min={0}
                max={24}
                step={0.5}
                className="px-3 py-2.5 rounded-xl text-sm text-foreground font-body outline-none"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
                data-ocid="health-sleep-input"
              />
            </div>
          </div>

          {/* Sleep time */}
          <div className="flex flex-col gap-1.5 mb-3">
            <label
              htmlFor="sleep-time-input"
              className="text-xs text-muted-foreground font-body flex items-center gap-1"
            >
              <Moon className="w-3 h-3" />
              Bedtime (optional)
            </label>
            <input
              id="sleep-time-input"
              type="time"
              value={sleepTime}
              onChange={(e) => setSleepTime(e.target.value)}
              className="px-3 py-2.5 rounded-xl text-sm text-foreground font-body outline-none w-full"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              data-ocid="health-sleep-time-input"
            />
          </div>

          {/* Mood selector */}
          <div className="mb-3">
            <p className="text-xs text-muted-foreground font-body mb-2 flex items-center gap-1">
              <Brain className="w-3 h-3" />
              How are you feeling?
            </p>
            <div className="flex justify-between" data-ocid="mood-selector">
              {([1, 2, 3, 4, 5] as MoodLevel[]).map((mood) => (
                <button
                  key={mood}
                  type="button"
                  onClick={() => setSelectedMood(mood)}
                  className="flex flex-col items-center gap-1 p-2 rounded-xl transition-all active:scale-90"
                  style={
                    selectedMood === mood
                      ? {
                          background: `${getMoodColor(mood)}25`,
                          border: `1px solid ${getMoodColor(mood)}60`,
                        }
                      : { background: "transparent" }
                  }
                  aria-label={MOOD_LABELS[mood]}
                  data-ocid={`mood-${mood}`}
                >
                  <span
                    className="text-2xl"
                    style={{
                      display: "inline-block",
                      animation:
                        selectedMood === mood
                          ? "breathing 2s ease-in-out infinite"
                          : "none",
                    }}
                  >
                    {MOOD_EMOJIS[mood]}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-body">
                    {MOOD_LABELS[mood]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Daily note */}
          <div className="flex flex-col gap-1.5 mb-4">
            <label
              htmlFor="daily-note-input"
              className="text-xs text-muted-foreground font-body"
            >
              Daily Note (optional)
            </label>
            <textarea
              id="daily-note-input"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="How did your day go? Any wins, challenges…"
              rows={2}
              className="px-3 py-2.5 rounded-xl text-sm text-foreground font-body outline-none resize-none"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              data-ocid="health-note-input"
            />
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="btn-primary w-full flex items-center justify-center gap-2"
            data-ocid="health-save-btn"
          >
            {saved ? (
              <>✅ Saved! +5 XP</>
            ) : (
              <>
                <TrendingUp className="w-4 h-4" />
                Save Today's Log
              </>
            )}
          </button>
        </GlassCard>

        {/* AI Health Tip */}
        <GlassCard padding="md" data-ocid="ai-health-tip">
          <div className="flex items-start gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 animate-pulse-glow"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.3), oklch(0.68 0.21 188 / 0.3))",
              }}
            >
              <Brain
                className="w-4 h-4"
                style={{ color: "oklch(0.62 0.22 270)" }}
              />
            </div>
            <div className="min-w-0">
              <p
                className="text-xs font-semibold font-display mb-1"
                style={{ color: "oklch(0.62 0.22 270)" }}
              >
                AI Health Tip for Today
              </p>
              <p className="text-sm text-foreground/80 font-body leading-relaxed">
                {aiTip}
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Weekly health chart */}
        {weekLogs.length > 0 && (
          <GlassCard padding="md" data-ocid="weekly-chart">
            <p className="text-sm font-semibold font-display text-foreground mb-4">
              Weekly Overview
            </p>
            {/* Calorie chart */}
            <div className="mb-4">
              <p className="text-xs text-muted-foreground font-body mb-2 flex items-center gap-1">
                <Utensils className="w-3 h-3" />
                Calories (last 7 days)
              </p>
              <div className="flex items-end gap-2 h-20">
                {WEEKLY_DAYS.map((day, i) => {
                  const log = weekLogs.find(
                    (_, li) => li === weekLogs.length - 1 - (6 - i),
                  );
                  const val = log?.caloriesIn ?? 0;
                  const barHeight =
                    val > 0 ? Math.max(12, (val / maxCalories) * 80) : 4;
                  return (
                    <div
                      key={day}
                      className="flex-1 flex flex-col items-center gap-1"
                    >
                      <div
                        className="w-full rounded-lg transition-all duration-500"
                        style={{
                          height: barHeight,
                          background:
                            val > 0
                              ? "linear-gradient(180deg, oklch(0.62 0.22 270 / 0.8), oklch(0.68 0.21 188 / 0.6))"
                              : "rgba(255,255,255,0.05)",
                          boxShadow:
                            val > 0
                              ? "0 0 8px oklch(0.62 0.22 270 / 0.3)"
                              : "none",
                        }}
                      />
                      <span className="text-[9px] text-muted-foreground font-body">
                        {day}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sleep chart */}
            <div>
              <p className="text-xs text-muted-foreground font-body mb-2 flex items-center gap-1">
                <Moon className="w-3 h-3" />
                Sleep hours (last 7 days)
              </p>
              <div className="flex items-end gap-2 h-16">
                {WEEKLY_DAYS.map((day, i) => {
                  const log = weekLogs.find(
                    (_, li) => li === weekLogs.length - 1 - (6 - i),
                  );
                  const val = log?.sleepHours ?? 0;
                  const barHeight =
                    val > 0 ? Math.max(8, (val / maxSleep) * 64) : 4;
                  const isGood = val >= 7;
                  return (
                    <div
                      key={day}
                      className="flex-1 flex flex-col items-center gap-1"
                    >
                      <div
                        className="w-full rounded-lg transition-all duration-500"
                        style={{
                          height: barHeight,
                          background:
                            val > 0
                              ? isGood
                                ? "linear-gradient(180deg, oklch(0.68 0.21 188 / 0.8), oklch(0.55 0.18 240 / 0.6))"
                                : "linear-gradient(180deg, oklch(0.65 0.22 25 / 0.8), oklch(0.72 0.16 45 / 0.6))"
                              : "rgba(255,255,255,0.05)",
                          boxShadow:
                            val > 0
                              ? isGood
                                ? "0 0 6px oklch(0.68 0.21 188 / 0.3)"
                                : "0 0 6px oklch(0.65 0.22 25 / 0.3)"
                              : "none",
                        }}
                      />
                      <span className="text-[9px] text-muted-foreground font-body">
                        {day}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-2 h-2 rounded-sm"
                    style={{
                      background: "oklch(0.68 0.21 188 / 0.8)",
                    }}
                  />
                  <span className="text-[10px] text-muted-foreground">
                    ≥7h Good
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-2 h-2 rounded-sm"
                    style={{ background: "oklch(0.65 0.22 25 / 0.8)" }}
                  />
                  <span className="text-[10px] text-muted-foreground">
                    Below target
                  </span>
                </div>
              </div>
            </div>
          </GlassCard>
        )}

        {/* Quick links to sub-features */}
        <h2 className="text-sm font-semibold font-display text-muted-foreground uppercase tracking-wider">
          Track More
        </h2>
        {[
          {
            to: ROUTES.WATER,
            emoji: "💧",
            label: "Water Tracking",
            desc: "Log daily hydration",
          },
          {
            to: ROUTES.SKIN,
            emoji: "✨",
            label: "Skin Analysis",
            desc: "AI skin care routine",
          },
          {
            to: ROUTES.HAIR,
            emoji: "💆",
            label: "Hair Analysis",
            desc: "AI hair growth tips",
          },
        ].map(({ to, emoji, label, desc }) => (
          <GlassCard
            key={to}
            hover
            glow="primary"
            onClick={() => navigate({ to })}
            data-ocid={`health-link-${label.toLowerCase().replace(/\s/g, "-")}`}
          >
            <div className="flex items-center gap-3">
              <span
                className="text-2xl animate-pulse-glow"
                style={{ display: "inline-block" }}
              >
                {emoji}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold font-display text-foreground">
                  {label}
                </p>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
              <span className="text-muted-foreground ml-auto text-lg">›</span>
            </div>
          </GlassCard>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
