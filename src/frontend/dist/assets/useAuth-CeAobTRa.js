import { b as useInternetIdentity, f as useQueryClient, r as reactExports } from "./index-72IJiV0A.js";
function useAuth() {
  const { login, clear, isLoginSuccess, identity, loginStatus } = useInternetIdentity();
  const queryClient = useQueryClient();
  const isAuthenticated = !!identity && isLoginSuccess;
  const isLoading = loginStatus === "logging-in";
  const principal = (identity == null ? void 0 : identity.getPrincipal()) ?? null;
  const principalText = (principal == null ? void 0 : principal.toString()) ?? null;
  const handleLogin = reactExports.useCallback(async () => {
    try {
      await login();
    } catch (error) {
      const err = error;
      if ((err == null ? void 0 : err.message) === "User is already authenticated") {
        await clear();
        setTimeout(() => login(), 300);
      } else {
        console.error("Login error:", err);
      }
    }
  }, [login, clear]);
  const handleLogout = reactExports.useCallback(async () => {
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
    loginStatus
  };
}
export {
  useAuth as u
};
