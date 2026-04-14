import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";

export function useAuth() {
  const { login, clear, isLoginSuccess, identity, loginStatus } =
    useInternetIdentity();
  const queryClient = useQueryClient();

  const isAuthenticated = !!identity && isLoginSuccess;
  const isLoading = loginStatus === "logging-in";
  const principal = identity?.getPrincipal() ?? null;
  const principalText = principal?.toString() ?? null;

  const handleLogin = useCallback(async () => {
    try {
      await login();
    } catch (error: unknown) {
      const err = error as Error;
      if (err?.message === "User is already authenticated") {
        await clear();
        setTimeout(() => login(), 300);
      } else {
        console.error("Login error:", err);
      }
    }
  }, [login, clear]);

  const handleLogout = useCallback(async () => {
    await clear();
    queryClient.clear();
  }, [clear, queryClient]);

  return {
    isAuthenticated,
    isLoginSuccess,
    isLoading,
    login: handleLogin,
    logout: handleLogout,
    identity,
    principal,
    principalText,
    loginStatus,
  };
}
