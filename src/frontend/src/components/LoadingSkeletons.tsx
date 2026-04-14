import { cn } from "@/lib/utils";

// ─── Base Skeleton ─────────────────────────────────────────────────────────────
function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded-xl", className)}
      style={{ background: "rgba(255,255,255,0.06)" }}
    />
  );
}

// ─── Dashboard Cards Skeleton ──────────────────────────────────────────────────
export function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-4 px-4 pt-4">
      {/* Greeting */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-7 w-48" />
        </div>
        <Skeleton className="h-12 w-12 rounded-full" />
      </div>

      {/* XP Bar */}
      <Skeleton className="h-6 w-full rounded-full" />

      {/* Stats row */}
      <div className="flex gap-3 overflow-hidden">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="flex-shrink-0 w-36 h-28 rounded-2xl" />
        ))}
      </div>

      {/* Task list */}
      <div className="flex flex-col gap-3">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

// ─── Card Grid Skeleton ────────────────────────────────────────────────────────
export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3 px-4">
      {Array.from({ length: count }, (_, i) => {
        const k = `card-sk-${i}`;
        return <Skeleton key={k} className="h-32 rounded-2xl" />;
      })}
    </div>
  );
}

// ─── List Skeleton ─────────────────────────────────────────────────────────────
export function ListSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="flex flex-col gap-3 px-4">
      {Array.from({ length: rows }, (_, i) => {
        const k = `list-row-${i}`;
        return (
          <div key={k} className="flex items-center gap-3">
            <Skeleton className="w-12 h-12 rounded-xl flex-shrink-0" />
            <div className="flex-1 flex flex-col gap-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Profile Skeleton ──────────────────────────────────────────────────────────
export function ProfileSkeleton() {
  return (
    <div className="flex flex-col items-center gap-4 px-4 pt-8">
      <Skeleton className="w-24 h-24 rounded-full" />
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-4 w-32" />
      <div className="w-full mt-4 flex flex-col gap-3">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-14 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

// ─── Leaderboard Skeleton ─────────────────────────────────────────────────────
export function LeaderboardSkeleton() {
  return (
    <div className="flex flex-col gap-3 px-4">
      {/* Top 3 podium */}
      <div className="flex items-end justify-center gap-4 py-4">
        <Skeleton className="w-20 h-24 rounded-2xl" />
        <Skeleton className="w-20 h-32 rounded-2xl" />
        <Skeleton className="w-20 h-20 rounded-2xl" />
      </div>

      {/* Rest of list */}
      {[1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="w-8 h-6 rounded" />
          <Skeleton className="w-10 h-10 rounded-full" />
          <div className="flex-1 flex flex-col gap-1.5">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3 w-1/3" />
          </div>
          <Skeleton className="w-16 h-6 rounded-full" />
        </div>
      ))}
    </div>
  );
}

// ─── Spinner (short actions) ──────────────────────────────────────────────────
export function Spinner({
  size = "md",
  className,
}: { size?: "sm" | "md" | "lg"; className?: string }) {
  const s = {
    sm: "w-4 h-4 border-2",
    md: "w-8 h-8 border-2",
    lg: "w-12 h-12 border-3",
  }[size];
  return (
    <div
      className={cn(
        "rounded-full border-primary/30 border-t-primary animate-spin",
        s,
        className,
      )}
      role="status"
      aria-label="Loading"
    />
  );
}

// ─── Upload Progress Bar (determinate) ───────────────────────────────────────
export function UploadProgress({
  progress,
  label,
}: { progress: number; label?: string }) {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{label}</span>
          <span className="text-foreground font-medium">
            {Math.round(progress)}%
          </span>
        </div>
      )}
      <div className="h-2 rounded-full bg-muted/40 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${Math.min(100, Math.max(0, progress))}%`,
            background:
              "linear-gradient(90deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
            boxShadow: "0 0 8px oklch(0.62 0.22 270 / 0.5)",
          }}
          role="progressbar"
          tabIndex={0}
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}

// ─── Brand Loading Screen ─────────────────────────────────────────────────────
export function BrandLoader({
  label = "Transform Yourself Daily",
}: { label?: string }) {
  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center z-50"
      style={{
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1428 100%)",
      }}
      data-ocid="brand-loader"
    >
      {/* Orb */}
      <div className="relative mb-8 animate-float">
        <div
          className="absolute inset-0 rounded-full animate-pulse-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(124,77,255,0.5) 0%, transparent 70%)",
            transform: "scale(2)",
            filter: "blur(12px)",
          }}
        />
        <div
          className="w-20 h-20 rounded-full animate-breathing"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, rgba(200,180,255,0.9), oklch(0.62 0.22 270) 40%, rgba(40,20,80,0.95))",
            boxShadow: "0 0 40px oklch(0.62 0.22 270 / 0.5)",
          }}
        />
      </div>

      {/* App name */}
      <h1 className="text-3xl font-bold font-display text-foreground mb-2 tracking-tight">
        AuraFlow
        <span style={{ color: "oklch(0.68 0.21 188)" }}>✦</span>
      </h1>

      <p className="text-sm text-muted-foreground font-body mb-8">{label}</p>

      {/* Loading bar */}
      <div
        className="w-48 h-1 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.08)" }}
      >
        <div
          className="h-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
            boxShadow: "0 0 12px oklch(0.62 0.22 270 / 0.7)",
            animation: "loading-bar 1.5s ease-in-out forwards",
          }}
        />
      </div>

      <style>{`
        @keyframes loading-bar {
          0% { width: 0%; }
          30% { width: 40%; }
          70% { width: 75%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}
