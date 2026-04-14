// ─── Date Utility Helpers ─────────────────────────────────────────────────────

/**
 * Returns today's date as YYYY-MM-DD string
 */
export function todayAsDateText(): string {
  return new Date().toISOString().split("T")[0];
}

/**
 * Returns the ISO week key for a given date (or today)
 * Format: YYYY-Www (e.g. "2025-W12")
 */
export function weekKey(date?: Date): string {
  const d = date ?? new Date();
  const jan1 = new Date(d.getFullYear(), 0, 1);
  const weekNum = Math.ceil(
    ((d.getTime() - jan1.getTime()) / 86400000 + jan1.getDay() + 1) / 7,
  );
  return `${d.getFullYear()}-W${String(weekNum).padStart(2, "0")}`;
}

/**
 * Format a date to a human-readable string (e.g. "Mon, Jan 13")
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/**
 * Format time from ISO string (e.g. "08:30 AM")
 */
export function formatTime(isoString: string): string {
  return new Date(isoString).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

/**
 * Returns relative time string (e.g. "2 hours ago", "just now")
 */
export function timeAgo(isoString: string): string {
  const diff = Date.now() - new Date(isoString).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

/**
 * Get how many days remain until a given date
 */
export function daysUntil(targetDate: string): number {
  const target = new Date(targetDate);
  const today = new Date();
  const diff = target.getTime() - today.getTime();
  return Math.max(0, Math.ceil(diff / 86400000));
}

/**
 * Get trial days remaining from trial start date
 */
export function trialDaysRemaining(
  trialStartDate: string,
  trialDays = 30,
): number {
  const start = new Date(trialStartDate);
  const end = new Date(start.getTime() + trialDays * 86400000);
  return daysUntil(end.toISOString().split("T")[0]);
}

/**
 * Format duration in seconds to mm:ss
 */
export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/**
 * Get array of last N days as YYYY-MM-DD strings (newest first)
 */
export function getLastNDays(n: number): string[] {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split("T")[0];
  });
}
