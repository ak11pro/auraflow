import { b as useInternetIdentity, g as useQuery, f as useQueryClient, a as useAppStore, h as useMutation } from "./index-72IJiV0A.js";
import { i as DAILY_TASKS, j as XP_STORAGE_KEY } from "./BottomNav-Bf5OJ_Ex.js";
import { t as todayAsDateText } from "./date-C_C6dkOA.js";
function loadXpData(principalId, date) {
  try {
    const raw = localStorage.getItem(
      `${XP_STORAGE_KEY}_${principalId}_${date}`
    );
    if (raw) return JSON.parse(raw);
  } catch {
  }
  return { date, totalXp: 0, completedTasks: [] };
}
function saveXpData(principalId, data) {
  localStorage.setItem(
    `${XP_STORAGE_KEY}_${principalId}_${data.date}`,
    JSON.stringify(data)
  );
}
function loadStreak(principalId) {
  const raw = localStorage.getItem(`auraflow_streak_${principalId}`);
  return raw ? Number.parseInt(raw, 10) : 0;
}
function useDailyXp() {
  const { identity, isLoginSuccess } = useInternetIdentity();
  const principalId = identity == null ? void 0 : identity.getPrincipal().toString();
  const today = todayAsDateText();
  return useQuery({
    queryKey: ["dailyXp", principalId, today],
    queryFn: () => {
      if (!principalId) return { date: today, totalXp: 0, completedTasks: [] };
      return loadXpData(principalId, today);
    },
    enabled: !!principalId && isLoginSuccess
  });
}
function useDailyTasks() {
  const { data: xpData } = useDailyXp();
  const completedIds = (xpData == null ? void 0 : xpData.completedTasks) ?? [];
  return DAILY_TASKS.map((task) => ({
    ...task,
    completed: completedIds.includes(task.id)
  }));
}
function useCompleteTask() {
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const setDailyXp = useAppStore((s) => s.setDailyXp);
  const today = todayAsDateText();
  return useMutation({
    mutationFn: async (taskId) => {
      const principalId = identity == null ? void 0 : identity.getPrincipal().toString();
      if (!principalId) throw new Error("Not authenticated");
      const current = loadXpData(principalId, today);
      if (current.completedTasks.includes(taskId)) return current;
      const task = DAILY_TASKS.find((t) => t.id === taskId);
      if (!task) throw new Error("Task not found");
      const updated = {
        date: today,
        totalXp: current.totalXp + task.xpReward,
        completedTasks: [...current.completedTasks, taskId]
      };
      saveXpData(principalId, updated);
      return updated;
    },
    onSuccess: (data) => {
      const principalId = identity == null ? void 0 : identity.getPrincipal().toString();
      queryClient.setQueryData(["dailyXp", principalId, today], data);
      setDailyXp(data);
    }
  });
}
function useTotalXp() {
  const { identity, isLoginSuccess } = useInternetIdentity();
  const principalId = identity == null ? void 0 : identity.getPrincipal().toString();
  const { data } = useQuery({
    queryKey: ["totalXp", principalId],
    queryFn: () => {
      if (!principalId) return 0;
      let total = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key == null ? void 0 : key.startsWith(`${XP_STORAGE_KEY}_${principalId}_`)) {
          try {
            const entry = JSON.parse(
              localStorage.getItem(key) ?? "{}"
            );
            total += entry.totalXp ?? 0;
          } catch {
          }
        }
      }
      return total;
    },
    enabled: !!principalId && isLoginSuccess
  });
  return data ?? 0;
}
function useStreak() {
  const { identity } = useInternetIdentity();
  const principalId = identity == null ? void 0 : identity.getPrincipal().toString();
  if (!principalId) return 0;
  return loadStreak(principalId);
}
export {
  useTotalXp as a,
  useStreak as b,
  useDailyTasks as c,
  useCompleteTask as d,
  useDailyXp as u
};
