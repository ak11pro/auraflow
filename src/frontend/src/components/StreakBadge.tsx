import { cn } from "@/lib/utils";

interface StreakBadgeProps {
  streak: number;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: { container: "px-2 py-1", emoji: "text-sm", text: "text-xs" },
  md: { container: "px-3 py-1.5", emoji: "text-lg", text: "text-sm" },
  lg: { container: "px-4 py-2", emoji: "text-2xl", text: "text-base" },
};

export function StreakBadge({
  streak,
  showLabel = true,
  size = "md",
  className,
}: StreakBadgeProps) {
  const s = sizeMap[size];
  const isActive = streak > 0;

  return (
    <div
      className={cn(
        "flex items-center gap-1.5 rounded-full glass-card",
        s.container,
        className,
      )}
      style={
        isActive
          ? {
              borderColor: "rgba(255, 120, 0, 0.35)",
              boxShadow: "0 0 12px rgba(255, 120, 0, 0.2)",
            }
          : {}
      }
      aria-label={`${streak} day streak`}
    >
      <span
        className={cn(s.emoji, isActive && "animate-streak-pulse")}
        style={{ display: "inline-block" }}
      >
        🔥
      </span>
      {showLabel && (
        <span className={cn(s.text, "font-bold font-display")}>
          {streak}
          <span className="font-normal text-muted-foreground">
            {" "}
            day{streak !== 1 ? "s" : ""}
          </span>
        </span>
      )}
    </div>
  );
}

// Compact fire-only version
export function FireIcon({
  streak,
  className,
}: { streak: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <span
        className={cn("text-lg", streak > 0 && "animate-streak-pulse")}
        style={{ display: "inline-block" }}
      >
        🔥
      </span>
      <span className="text-sm font-bold font-display text-foreground">
        {streak}
      </span>
    </div>
  );
}
