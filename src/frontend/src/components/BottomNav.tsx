import { cn } from "@/lib/utils";
import { useRouter } from "@tanstack/react-router";
import { Brain, Dumbbell, Heart, Home, User } from "lucide-react";
import { ROUTES } from "../lib/constants";

const NAV_ITEMS = [
  {
    route: ROUTES.HOME,
    label: "Home",
    Icon: Home,
    animation: "animate-pulse-glow",
  },
  {
    route: ROUTES.HEALTH,
    label: "Health",
    Icon: Heart,
    animation: "animate-breathing",
  },
  {
    route: ROUTES.FITNESS,
    label: "Fitness",
    Icon: Dumbbell,
    animation: "animate-wave",
  },
  {
    route: ROUTES.MEDITATION,
    label: "Calm",
    Icon: Brain,
    animation: "animate-breathing",
  },
  {
    route: ROUTES.PROFILE,
    label: "Profile",
    Icon: User,
    animation: "animate-float",
  },
] as const;

export function BottomNav() {
  const router = useRouter();
  const pathname = router.state.location.pathname;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 safe-pb"
      style={{
        background: "rgba(11, 15, 26, 0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(124, 77, 255, 0.15)",
      }}
      aria-label="Main navigation"
      data-ocid="bottom-nav"
    >
      <div className="flex items-center justify-around px-2 py-2 max-w-lg mx-auto">
        {NAV_ITEMS.map(({ route, label, Icon, animation }) => {
          const isActive =
            pathname === route || pathname.startsWith(`${route}/`);

          return (
            <button
              key={route}
              type="button"
              onClick={() => router.navigate({ to: route })}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-2 rounded-2xl transition-all duration-200",
                "min-w-0 min-h-[52px]",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground/70",
              )}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
              data-ocid={`nav-${label.toLowerCase()}`}
            >
              <div
                className={cn(
                  "flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-200",
                  isActive ? "bg-primary/15 shadow-glow-sm" : "bg-transparent",
                )}
              >
                <Icon
                  className={cn(
                    "w-5 h-5 transition-all duration-200",
                    isActive && animation,
                  )}
                  strokeWidth={isActive ? 2.5 : 1.8}
                  style={
                    isActive
                      ? {
                          filter:
                            "drop-shadow(0 0 6px oklch(0.62 0.22 270 / 0.7))",
                        }
                      : {}
                  }
                />
              </div>
              <span
                className={cn(
                  "text-[10px] font-medium font-body transition-all duration-200",
                  isActive ? "opacity-100" : "opacity-60",
                )}
              >
                {label}
              </span>

              {/* Active indicator dot */}
              {isActive && (
                <div
                  className="absolute bottom-1.5 w-1 h-1 rounded-full"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                    boxShadow: "0 0 6px oklch(0.62 0.22 270 / 0.8)",
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
