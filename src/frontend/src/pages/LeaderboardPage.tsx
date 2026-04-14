import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Flame, Globe, RefreshCw, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";
import { BottomNav } from "../components/BottomNav";
import { GlassCard } from "../components/GlassCard";
import { leaderboardApi } from "../lib/api";
import { ROUTES } from "../lib/constants";
import type { LeaderboardEntry } from "../types";

// Simulate current user
const CURRENT_USER_ID = "a5";

function getDaysUntilMonday(): number {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon...
  const daysUntil = day === 1 ? 7 : (8 - day) % 7;
  return daysUntil;
}

function getWeekRange(): string {
  const now = new Date();
  const day = now.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diff);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return `${fmt(monday)} – ${fmt(sunday)}`;
}

const PODIUM_CONFIG = [
  {
    idx: 1,
    size: "w-14 h-14",
    barHeight: "h-16",
    borderColor: "rgba(192,192,192,0.35)",
    bg: "rgba(192,192,192,0.12)",
    textColor: "rgba(192,192,192,0.9)",
    crown: "🥈",
    pillarBg: "rgba(192,192,192,0.08)",
  },
  {
    idx: 0,
    size: "w-16 h-16",
    barHeight: "h-24",
    borderColor: "oklch(0.62 0.22 270 / 0.5)",
    bg: "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.25), oklch(0.68 0.21 188 / 0.25))",
    textColor: "oklch(0.62 0.22 270)",
    crown: "🥇",
    pillarBg: "rgba(124,77,255,0.12)",
  },
  {
    idx: 2,
    size: "w-12 h-12",
    barHeight: "h-12",
    borderColor: "rgba(205,127,50,0.35)",
    bg: "rgba(205,127,50,0.12)",
    textColor: "rgba(205,127,50,0.9)",
    crown: "🥉",
    pillarBg: "rgba(205,127,50,0.08)",
  },
];

function PodiumCard({
  entry,
  config,
  delay,
}: {
  entry: LeaderboardEntry | undefined;
  config: (typeof PODIUM_CONFIG)[number];
  delay: number;
}) {
  if (!entry) return null;
  const isFirst = config.idx === 0;
  return (
    <motion.div
      className="flex flex-col items-center gap-1"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, type: "spring", stiffness: 200 }}
    >
      <span
        className={cn("text-2xl", isFirst && "animate-streak-pulse")}
        style={{ display: "inline-block" }}
      >
        {config.crown}
      </span>
      <div
        className={cn(
          "rounded-2xl flex items-center justify-center text-xl font-bold font-display overflow-hidden",
          config.size,
        )}
        style={{
          background: config.bg,
          border: `1px solid ${config.borderColor}`,
          boxShadow: isFirst
            ? "0 0 24px oklch(0.62 0.22 270 / 0.35)"
            : undefined,
          color: config.textColor,
        }}
      >
        {entry.avatarUrl ? (
          <img
            src={entry.avatarUrl}
            alt={entry.username}
            className="w-full h-full object-cover"
          />
        ) : (
          entry.username.charAt(0).toUpperCase()
        )}
      </div>
      {/* Name + XP pillar */}
      <div
        className={cn(
          "flex flex-col items-center justify-start pt-2 rounded-t-xl w-16",
          config.barHeight,
        )}
        style={{ background: config.pillarBg }}
      >
        <p
          className="text-[10px] font-bold font-display text-foreground truncate w-full text-center px-1"
          title={entry.username}
        >
          {entry.username}
        </p>
        <p
          className="text-[10px] font-medium"
          style={{ color: config.textColor }}
        >
          {entry.weeklyXp} XP
        </p>
      </div>
    </motion.div>
  );
}

export default function LeaderboardPage() {
  const navigate = useNavigate();
  const allEntries = leaderboardApi.getWeekly();
  const entries = useMemo(
    () =>
      allEntries.map((e) => ({
        ...e,
        isCurrentUser: e.userId === CURRENT_USER_ID,
      })),
    [allEntries],
  );

  const top3 = entries.slice(0, 3);
  const rest = entries.slice(3);
  const daysLeft = getDaysUntilMonday();
  const weekRange = getWeekRange();

  return (
    <div
      className="min-h-dvh pb-24"
      style={{
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)",
      }}
      data-ocid="leaderboard-page"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-safe pt-6 pb-2">
        <button
          type="button"
          onClick={() => navigate({ to: ROUTES.HOME })}
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all active:scale-90"
          style={{ background: "rgba(255,255,255,0.06)" }}
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4 text-muted-foreground" />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold font-display text-foreground flex items-center gap-2">
            Global Leaderboard
            <Globe
              className="w-4 h-4 animate-pulse-glow flex-shrink-0"
              style={{ color: "oklch(0.68 0.21 188)" }}
            />
          </h1>
          <p className="text-xs text-muted-foreground font-body">{weekRange}</p>
        </div>
        <Trophy
          className="w-5 h-5 animate-streak-pulse flex-shrink-0"
          style={{ color: "oklch(0.72 0.16 60)" }}
        />
      </div>

      {/* Reset timer banner */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mx-4 mb-4 flex items-center gap-2 px-4 py-2.5 rounded-2xl"
        style={{
          background: "rgba(0,229,255,0.07)",
          border: "1px solid rgba(0,229,255,0.18)",
        }}
        data-ocid="leaderboard-reset-banner"
      >
        <RefreshCw
          className="w-3.5 h-3.5 flex-shrink-0"
          style={{ color: "oklch(0.68 0.21 188)" }}
        />
        <p
          className="text-xs font-body"
          style={{ color: "oklch(0.68 0.21 188)" }}
        >
          Resets in{" "}
          <span className="font-bold">
            {daysLeft} day{daysLeft !== 1 ? "s" : ""}
          </span>{" "}
          • XP earned this week counts
        </p>
      </motion.div>

      <div className="px-4 flex flex-col gap-4">
        {/* Podium */}
        <GlassCard padding="md" data-ocid="leaderboard-podium">
          <div className="flex items-end justify-center gap-4 py-2">
            {PODIUM_CONFIG.map((cfg, i) => (
              <PodiumCard
                key={cfg.idx}
                entry={top3[cfg.idx]}
                config={cfg}
                delay={0.15 + i * 0.08}
              />
            ))}
          </div>
        </GlassCard>

        {/* Rows 4–10 */}
        <div className="flex flex-col gap-2" data-ocid="leaderboard-list">
          {rest.map((entry, i) => (
            <motion.div
              key={entry.userId}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.07, duration: 0.35 }}
            >
              <div
                className={cn(
                  "glass-card p-3 flex items-center gap-3 transition-all",
                  entry.isCurrentUser && "glow-primary",
                )}
                style={
                  entry.isCurrentUser
                    ? {
                        border: "1px solid oklch(0.62 0.22 270 / 0.5)",
                        boxShadow: "0 0 18px oklch(0.62 0.22 270 / 0.25)",
                      }
                    : undefined
                }
                data-ocid={`leaderboard-row-${entry.rank}`}
              >
                {/* Rank */}
                <span
                  className="text-sm font-bold font-display w-6 text-center flex-shrink-0"
                  style={{
                    color: entry.isCurrentUser
                      ? "oklch(0.62 0.22 270)"
                      : "oklch(0.55 0.008 264)",
                  }}
                >
                  #{entry.rank}
                </span>

                {/* Avatar */}
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 overflow-hidden"
                  style={{
                    background: entry.isCurrentUser
                      ? "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.3), oklch(0.68 0.21 188 / 0.3))"
                      : "rgba(124,77,255,0.12)",
                    border: `1px solid ${entry.isCurrentUser ? "oklch(0.62 0.22 270 / 0.4)" : "rgba(124,77,255,0.15)"}`,
                    color: entry.isCurrentUser
                      ? "oklch(0.62 0.22 270)"
                      : "oklch(0.65 0.008 264)",
                  }}
                >
                  {entry.avatarUrl ? (
                    <img
                      src={entry.avatarUrl}
                      alt={entry.username}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    entry.username.charAt(0).toUpperCase()
                  )}
                </div>

                {/* Name + meta */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-medium font-display text-foreground truncate">
                      {entry.username}
                    </p>
                    {entry.isCurrentUser && (
                      <span
                        className="text-[9px] px-1.5 py-0.5 rounded-full font-bold flex-shrink-0"
                        style={{
                          background: "oklch(0.62 0.22 270 / 0.2)",
                          color: "oklch(0.62 0.22 270)",
                        }}
                      >
                        YOU
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-muted-foreground font-body">
                    Lv {entry.level}
                  </p>
                </div>

                {/* Streak */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Flame
                    className="w-3.5 h-3.5"
                    style={{ color: "oklch(0.65 0.19 45)" }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {entry.streak}d
                  </span>
                </div>

                {/* XP badge */}
                <span
                  className="text-xs font-bold font-display px-2.5 py-1 rounded-full flex-shrink-0"
                  style={{
                    background: entry.isCurrentUser
                      ? "oklch(0.62 0.22 270 / 0.2)"
                      : "rgba(124,77,255,0.08)",
                    color: entry.isCurrentUser
                      ? "oklch(0.62 0.22 270)"
                      : "oklch(0.62 0.22 270 / 0.7)",
                    border: `1px solid ${entry.isCurrentUser ? "oklch(0.62 0.22 270 / 0.3)" : "transparent"}`,
                  }}
                >
                  {entry.weeklyXp} XP
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="text-center text-xs text-muted-foreground font-body pb-2"
        >
          🛡️ Anonymous ranking — no personal info shown
        </motion.p>
      </div>

      <BottomNav />
    </div>
  );
}
