import { cn } from "@/lib/utils";
import { getLevel, getLevelProgress, getXpToNextLevel } from "../lib/constants";

interface XPBarProps {
  totalXp: number;
  showLabel?: boolean;
  showLevel?: boolean;
  compact?: boolean;
  className?: string;
}

export function XPBar({
  totalXp,
  showLabel = true,
  showLevel = true,
  compact = false,
  className,
}: XPBarProps) {
  const level = getLevel(totalXp);
  const progress = getLevelProgress(totalXp);
  const xpInLevel = getXpToNextLevel(totalXp);

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {(showLabel || showLevel) && (
        <div className="flex items-center justify-between">
          {showLevel && (
            <div className="flex items-center gap-1.5">
              <span
                className="px-2 py-0.5 rounded-full text-xs font-bold font-display"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                  color: "white",
                }}
              >
                Lv {level}
              </span>
            </div>
          )}
          {showLabel && (
            <span className="text-xs text-muted-foreground font-body">
              {xpInLevel}
              <span className="text-muted-foreground/60">/100 XP</span>
            </span>
          )}
        </div>
      )}

      {/* Progress track */}
      <div
        className={cn(
          "relative w-full rounded-full overflow-hidden",
          compact ? "h-1.5" : "h-2.5",
          "bg-muted/40",
        )}
        role="progressbar"
        tabIndex={0}
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Level ${level}, ${xpInLevel} XP`}
      >
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${progress}%`,
            background:
              "linear-gradient(90deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
            boxShadow: "0 0 8px oklch(0.62 0.22 270 / 0.6)",
          }}
        />

        {/* Animated shimmer */}
        <div
          className="absolute inset-y-0 rounded-full opacity-60"
          style={{
            width: `${progress}%`,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)",
            animation: "shimmer 2s ease-in-out infinite",
            backgroundSize: "200% 100%",
          }}
        />
      </div>
    </div>
  );
}

// Daily XP indicator (shows today's earned XP out of 50 max)
interface DailyXPBadgeProps {
  earned: number;
  max?: number;
  className?: string;
}

export function DailyXPBadge({
  earned,
  max = 50,
  className,
}: DailyXPBadgeProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card",
        className,
      )}
    >
      <span
        className="text-sm animate-pulse-glow"
        style={{ color: "oklch(0.65 0.19 45)" }}
      >
        ⭐
      </span>
      <span className="text-sm font-bold font-display text-foreground">
        {earned}
        <span className="text-muted-foreground font-normal">/{max} XP</span>
      </span>
    </div>
  );
}
