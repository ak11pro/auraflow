import { j as jsxRuntimeExports, e as cn } from "./index-72IJiV0A.js";
import { e as getLevel, f as getXpToNextLevel, h as getLevelProgress } from "./BottomNav-Bf5OJ_Ex.js";
const sizeMap = {
  sm: { container: "px-2 py-1", emoji: "text-sm", text: "text-xs" },
  md: { container: "px-3 py-1.5", emoji: "text-lg", text: "text-sm" },
  lg: { container: "px-4 py-2", emoji: "text-2xl", text: "text-base" }
};
function StreakBadge({
  streak,
  showLabel = true,
  size = "md",
  className
}) {
  const s = sizeMap[size];
  const isActive = streak > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex items-center gap-1.5 rounded-full glass-card",
        s.container,
        className
      ),
      style: isActive ? {
        borderColor: "rgba(255, 120, 0, 0.35)",
        boxShadow: "0 0 12px rgba(255, 120, 0, 0.2)"
      } : {},
      "aria-label": `${streak} day streak`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(s.emoji, isActive && "animate-streak-pulse"),
            style: { display: "inline-block" },
            children: "🔥"
          }
        ),
        showLabel && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cn(s.text, "font-bold font-display"), children: [
          streak,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-normal text-muted-foreground", children: [
            " ",
            "day",
            streak !== 1 ? "s" : ""
          ] })
        ] })
      ]
    }
  );
}
function XPBar({
  totalXp,
  showLabel = true,
  showLevel = true,
  compact = false,
  className
}) {
  const level = getLevel(totalXp);
  const progress = getLevelProgress(totalXp);
  const xpInLevel = getXpToNextLevel(totalXp);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex flex-col gap-1", className), children: [
    (showLabel || showLevel) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      showLevel && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: "px-2 py-0.5 rounded-full text-xs font-bold font-display",
          style: {
            background: "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
            color: "white"
          },
          children: [
            "Lv ",
            level
          ]
        }
      ) }),
      showLabel && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-body", children: [
        xpInLevel,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/60", children: "/100 XP" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: cn(
          "relative w-full rounded-full overflow-hidden",
          compact ? "h-1.5" : "h-2.5",
          "bg-muted/40"
        ),
        role: "progressbar",
        tabIndex: 0,
        "aria-valuenow": progress,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-label": `Level ${level}, ${xpInLevel} XP`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out",
              style: {
                width: `${progress}%`,
                background: "linear-gradient(90deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                boxShadow: "0 0 8px oklch(0.62 0.22 270 / 0.6)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-y-0 rounded-full opacity-60",
              style: {
                width: `${progress}%`,
                background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)",
                animation: "shimmer 2s ease-in-out infinite",
                backgroundSize: "200% 100%"
              }
            }
          )
        ]
      }
    )
  ] });
}
function DailyXPBadge({
  earned,
  max = 50,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "text-sm animate-pulse-glow",
            style: { color: "oklch(0.65 0.19 45)" },
            children: "⭐"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold font-display text-foreground", children: [
          earned,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-normal", children: [
            "/",
            max,
            " XP"
          ] })
        ] })
      ]
    }
  );
}
export {
  DailyXPBadge as D,
  StreakBadge as S,
  XPBar as X
};
