import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAppStore } from "../stores/appStore";
import type { UserProfile } from "../types";

// Since the backend is minimal, we use localStorage as a supplementary store
// for user profile data during MVP phase.
const PROFILE_KEY = "auraflow_profile";

function loadLocalProfile(principalId: string): UserProfile | null {
  try {
    const raw = localStorage.getItem(`${PROFILE_KEY}_${principalId}`);
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  } catch {
    return null;
  }
}

function saveLocalProfile(principalId: string, profile: UserProfile): void {
  localStorage.setItem(
    `${PROFILE_KEY}_${principalId}`,
    JSON.stringify(profile),
  );
}

export function useGetProfile() {
  const { identity, isLoginSuccess } = useInternetIdentity();
  const principalId = identity?.getPrincipal().toString();

  const query = useQuery<UserProfile | null>({
    queryKey: ["profile", principalId],
    queryFn: async () => {
      if (!principalId) return null;
      return loadLocalProfile(principalId);
    },
    enabled: !!principalId && isLoginSuccess,
    retry: false,
  });

  return {
    ...query,
    isLoading: !isLoginSuccess || query.isLoading,
    isFetched: isLoginSuccess && query.isFetched,
  };
}

export function useCreateProfile() {
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const setProfile = useAppStore((s) => s.setProfile);

  return useMutation({
    mutationFn: async (
      profile: Omit<UserProfile, "id" | "createdAt" | "isPremium">,
    ) => {
      const principalId = identity?.getPrincipal().toString();
      if (!principalId) throw new Error("Not authenticated");

      const now = new Date().toISOString();
      const trialStart = now;
      const newProfile: UserProfile = {
        ...profile,
        id: principalId,
        isPremium: false,
        trialStartDate: trialStart,
        createdAt: now,
      };
      saveLocalProfile(principalId, newProfile);
      return newProfile;
    },
    onSuccess: (profile) => {
      const principalId = identity?.getPrincipal().toString();
      queryClient.setQueryData(["profile", principalId], profile);
      setProfile(profile);
    },
  });
}

export function useUpdateProfile() {
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const setProfile = useAppStore((s) => s.setProfile);

  return useMutation({
    mutationFn: async (updates: Partial<UserProfile>) => {
      const principalId = identity?.getPrincipal().toString();
      if (!principalId) throw new Error("Not authenticated");
      const existing = loadLocalProfile(principalId);
      if (!existing) throw new Error("Profile not found");
      const updated: UserProfile = { ...existing, ...updates };
      saveLocalProfile(principalId, updated);
      return updated;
    },
    onSuccess: (profile) => {
      const principalId = identity?.getPrincipal().toString();
      queryClient.setQueryData(["profile", principalId], profile);
      setProfile(profile);
    },
  });
}
