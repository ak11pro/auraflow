import { create } from "zustand";
import type { DailyTask, DailyXp, PremiumStatus, UserProfile } from "../types";

interface AppStore {
  // User state
  profile: UserProfile | null;
  setProfile: (profile: UserProfile | null) => void;

  // XP state
  dailyXp: DailyXp | null;
  setDailyXp: (xp: DailyXp) => void;

  // Tasks
  tasks: DailyTask[];
  setTasks: (tasks: DailyTask[]) => void;
  completeTask: (taskId: string) => void;

  // Premium
  premium: PremiumStatus | null;
  setPremium: (status: PremiumStatus | null) => void;

  // UI state
  isInitialized: boolean;
  setInitialized: (v: boolean) => void;

  // Splash state
  splashDone: boolean;
  setSplashDone: (v: boolean) => void;

  // Reset
  reset: () => void;
}

const initialState = {
  profile: null,
  dailyXp: null,
  tasks: [],
  premium: null,
  isInitialized: false,
  splashDone: false,
};

export const useAppStore = create<AppStore>((set) => ({
  ...initialState,

  setProfile: (profile) => set({ profile }),
  setDailyXp: (dailyXp) => set({ dailyXp }),
  setTasks: (tasks) => set({ tasks }),
  completeTask: (taskId) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: true } : t,
      ),
    })),
  setPremium: (premium) => set({ premium }),
  setInitialized: (isInitialized) => set({ isInitialized }),
  setSplashDone: (splashDone) => set({ splashDone }),
  reset: () => set(initialState),
}));
