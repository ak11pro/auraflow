import { useInternetIdentity } from "@caffeineai/core-infrastructure";
// Route tree — all app routes wired together
import {
  Navigate,
  Outlet,
  createRootRoute,
  createRoute,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { BrandLoader, DashboardSkeleton } from "./components/LoadingSkeletons";
import { useGetProfile } from "./hooks/useProfile";

// ─── Lazy-loaded pages ────────────────────────────────────────────────────────
const SplashPage = lazy(() => import("./pages/SplashPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const OnboardingPage = lazy(() => import("./pages/OnboardingPage"));
const HomePage = lazy(() => import("./pages/HomePage"));
const ChatPage = lazy(() => import("./pages/ChatPage"));
const HealthPage = lazy(() => import("./pages/HealthPage"));
const WaterPage = lazy(() => import("./pages/WaterPage"));
const SkinPage = lazy(() => import("./pages/SkinPage"));
const HairPage = lazy(() => import("./pages/HairPage"));
const FitnessPage = lazy(() => import("./pages/FitnessPage"));
const MeditationPage = lazy(() => import("./pages/MeditationPage"));
const LeaderboardPage = lazy(() => import("./pages/LeaderboardPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const PremiumPage = lazy(() => import("./pages/PremiumPage"));
const ContentPage = lazy(() => import("./pages/ContentPage"));
const GamesPage = lazy(() => import("./pages/GamesPage"));

function PageFallback() {
  return <DashboardSkeleton />;
}

function S({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageFallback />}>{children}</Suspense>;
}

// ─── Auth Guard ───────────────────────────────────────────────────────────────
function AuthGuard() {
  const { isLoginSuccess, loginStatus } = useInternetIdentity();
  const { data: profile, isFetched } = useGetProfile();

  if (loginStatus === "initializing") return <BrandLoader />;
  if (!isLoginSuccess) return <Navigate to="/login" />;
  if (!isFetched) return <BrandLoader label="Loading your profile..." />;
  if (!profile) return <Navigate to="/onboarding" />;

  return <Outlet />;
}

// ─── Root Route ───────────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: Outlet,
});

// ─── Public Routes ────────────────────────────────────────────────────────────
const splashRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <S>
      <SplashPage />
    </S>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <S>
      <LoginPage />
    </S>
  ),
});

const onboardingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/onboarding",
  component: () => (
    <S>
      <OnboardingPage />
    </S>
  ),
});

// ─── Protected Layout Route ───────────────────────────────────────────────────
const protectedLayout = createRoute({
  getParentRoute: () => rootRoute,
  id: "protected",
  component: AuthGuard,
});

// ─── Protected Pages ──────────────────────────────────────────────────────────
const homeRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/home",
  component: () => (
    <S>
      <HomePage />
    </S>
  ),
});

const chatRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/chat",
  component: () => (
    <S>
      <ChatPage />
    </S>
  ),
});

const healthRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/health",
  component: () => (
    <S>
      <HealthPage />
    </S>
  ),
});

const waterRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/water",
  component: () => (
    <S>
      <WaterPage />
    </S>
  ),
});

const skinRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/skin",
  component: () => (
    <S>
      <SkinPage />
    </S>
  ),
});

const hairRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/hair",
  component: () => (
    <S>
      <HairPage />
    </S>
  ),
});

const fitnessRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/fitness",
  component: () => (
    <S>
      <FitnessPage />
    </S>
  ),
});

const meditationRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/meditation",
  component: () => (
    <S>
      <MeditationPage />
    </S>
  ),
});

const leaderboardRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/leaderboard",
  component: () => (
    <S>
      <LeaderboardPage />
    </S>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/profile",
  component: () => (
    <S>
      <ProfilePage />
    </S>
  ),
});

const premiumRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/premium",
  component: () => (
    <S>
      <PremiumPage />
    </S>
  ),
});

const contentRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/content",
  component: () => (
    <S>
      <ContentPage />
    </S>
  ),
});

const gamesRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/games",
  component: () => (
    <S>
      <GamesPage />
    </S>
  ),
});

// ─── Route Tree ───────────────────────────────────────────────────────────────
export const routeTree = rootRoute.addChildren([
  splashRoute,
  loginRoute,
  onboardingRoute,
  protectedLayout.addChildren([
    homeRoute,
    chatRoute,
    healthRoute,
    waterRoute,
    skinRoute,
    hairRoute,
    fitnessRoute,
    meditationRoute,
    leaderboardRoute,
    profileRoute,
    premiumRoute,
    contentRoute,
    gamesRoute,
  ]),
]);
