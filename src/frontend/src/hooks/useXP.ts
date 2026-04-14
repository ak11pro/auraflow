import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DAILY_TASKS, XP_STORAGE_KEY } from "../lib/constants";
import { todayAsDateText } from "../lib/utils/date";
import { useAppStore } from "../stores/appStore";
import type { DailyTask, DailyXp } from "../types";

function loadXpData(principalId: string, date: string): DailyXp {
  try {
    const raw = localStorage.getItem(
      `${XP_STORAGE_KEY}_${principalId}_${date}`,
    );
    if (raw) return JSON.parse(raw) as DailyXp;
  } catch {
    /* ignore */
  }
  return { date, totalXp: 0, completedTasks: [] };
}

function saveXpData(principalId: string, data: DailyXp): void {
  localStorage.setItem(
    `${XP_STORAGE_KEY}_${principalId}_${data.date}`,
    JSON.stringify(data),
  );
}

function loadStreak(principalId: string): number {
  const raw = localStorage.getItem(`auraflow_streak_${principalId}`);
  return raw ? Number.parseInt(raw, 10) : 0;
}

export function useDailyXp() {
  const { identity, isLoginSuccess } = useInternetIdentity();
  const principalId = identity?.getPrincipal().toString();
  const today = todayAsDateText();

  return useQuery<DailyXp>({
    queryKey: ["dailyXp", principalId, today],
    queryFn: () => {
      if (!principalId) return { date: today, totalXp: 0, completedTasks: [] };
      return loadXpData(principalId, today);
    },
    enabled: !!principalId && isLoginSuccess,
  });
}

export function useDailyTasks(): DailyTask[] {
  const { data: xpData } = useDailyXp();
  const completedIds = xpData?.completedTasks ?? [];

  return DAILY_TASKS.map((task) => ({
    ...task,
    completed: completedIds.includes(task.id),
  }));
}

export function useCompleteTask() {
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const setDailyXp = useAppStore((s) => s.setDailyXp);
  const today = todayAsDateText();

  return useMutation({
    mutationFn: async (taskId: string) => {
      const principalId = identity?.getPrincipal().toString();
      if (!principalId) throw new Error("Not authenticated");

      const current = loadXpData(principalId, today);
      if (current.completedTasks.includes(taskId)) return current;

      const task = DAILY_TASKS.find((t) => t.id === taskId);
      if (!task) throw new Error("Task not found");

      const updated: DailyXp = {
        date: today,
        totalXp: current.totalXp + task.xpReward,
        completedTasks: [...current.completedTasks, taskId],
      };
      saveXpData(principalId, updated);
      return updated;
    },
    onSuccess: (data) => {
      const principalId = identity?.getPrincipal().toString();
      queryClient.setQueryData(["dailyXp", principalId, today], data);
      setDailyXp(data);
    },
  });
}

export function useTotalXp(): number {
  const { identity, isLoginSuccess } = useInternetIdentity();
  const principalId = identity?.getPrincipal().toString();

  const { data } = useQuery<number>({
    queryKey: ["totalXp", principalId],
    queryFn: () => {
      if (!principalId) return 0;
      let total = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith(`${XP_STORAGE_KEY}_${principalId}_`)) {
          try {
            const entry = JSON.parse(
              localStorage.getItem(key) ?? "{}",
            ) as DailyXp;
            total += entry.totalXp ?? 0;
          } catch {
            /* ignore */
          }
        }
      }
      return total;
    },
    enabled: !!principalId && isLoginSuccess,
  });
  return data ?? 0;
}

export function useStreak(): number {
  const { identity } = useInternetIdentity();
  const principalId = identity?.getPrincipal().toString();
  if (!principalId) return 0;
  return loadStreak(principalId);
}
