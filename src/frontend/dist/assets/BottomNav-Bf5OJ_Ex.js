import { r as reactExports, k as useRouter, j as jsxRuntimeExports, e as cn } from "./index-72IJiV0A.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Icon = reactExports.forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => reactExports.createElement(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => reactExports.createElement(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const createLucideIcon = (iconName, iconNode) => {
  const Component = reactExports.forwardRef(
    ({ className, ...props }, ref) => reactExports.createElement(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  [
    "path",
    {
      d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
      key: "l5xja"
    }
  ],
  [
    "path",
    {
      d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
      key: "ep3f8r"
    }
  ],
  ["path", { d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4", key: "1p4c4q" }],
  ["path", { d: "M17.599 6.5a3 3 0 0 0 .399-1.375", key: "tmeiqw" }],
  ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
  ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
  ["path", { d: "M19.938 10.5a4 4 0 0 1 .585.396", key: "1qfode" }],
  ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
  ["path", { d: "M19.967 17.484A4 4 0 0 1 18 18", key: "159ez6" }]
];
const Brain = createLucideIcon("brain", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z",
      key: "9m4mmf"
    }
  ],
  ["path", { d: "m2.5 21.5 1.4-1.4", key: "17g3f0" }],
  ["path", { d: "m20.1 3.9 1.4-1.4", key: "1qn309" }],
  [
    "path",
    {
      d: "M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z",
      key: "1t2c92"
    }
  ],
  ["path", { d: "m9.6 14.4 4.8-4.8", key: "6umqxw" }]
];
const Dumbbell = createLucideIcon("dumbbell", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ]
];
const Heart = createLucideIcon("heart", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
const XP_STORAGE_KEY = "auraflow_xp";
const XP_PREMIUM_UNLOCK_COST = 150;
const TRIAL_DURATION_DAYS = 30;
const PREMIUM_PRICE_MONTHLY = 99;
const DAILY_TASKS = [
  {
    id: "water_goal",
    label: "Drink 2.5L of water",
    xpReward: 5,
    category: "water",
    icon: "💧"
  },
  {
    id: "workout",
    label: "Complete a workout session",
    xpReward: 5,
    category: "exercise",
    icon: "💪"
  },
  {
    id: "meditation",
    label: "Meditate for 10 minutes",
    xpReward: 5,
    category: "meditation",
    icon: "🧘"
  },
  {
    id: "skincare_am",
    label: "Follow morning skincare routine",
    xpReward: 5,
    category: "skincare",
    icon: "✨"
  },
  {
    id: "skincare_pm",
    label: "Follow night skincare routine",
    xpReward: 5,
    category: "skincare",
    icon: "🌙"
  },
  {
    id: "haircare",
    label: "Complete hair care routine",
    xpReward: 5,
    category: "haircare",
    icon: "💆"
  },
  {
    id: "sleep_8h",
    label: "Sleep 8 hours",
    xpReward: 5,
    category: "sleep",
    icon: "😴"
  },
  {
    id: "nutrition",
    label: "Log your meals",
    xpReward: 5,
    category: "nutrition",
    icon: "🥗"
  },
  {
    id: "stretch",
    label: "Do your stretch routine",
    xpReward: 5,
    category: "exercise",
    icon: "🤸"
  },
  {
    id: "gratitude",
    label: "Practice gratitude",
    xpReward: 5,
    category: "meditation",
    icon: "🙏"
  }
];
const WATER_QUICK_OPTIONS = [150, 250, 350, 500];
const ROUTES = {
  HOME: "/home",
  CHAT: "/chat",
  HEALTH: "/health",
  WATER: "/water",
  SKIN: "/skin",
  HAIR: "/hair",
  FITNESS: "/fitness",
  MEDITATION: "/meditation",
  LEADERBOARD: "/leaderboard",
  PROFILE: "/profile",
  PREMIUM: "/premium",
  CONTENT: "/content",
  GAMES: "/games"
};
const BREATHING_PATTERNS = {
  calm: [
    { phase: "inhale", durationSeconds: 4, label: "Breathe In" },
    { phase: "hold", durationSeconds: 7, label: "Hold" },
    { phase: "exhale", durationSeconds: 8, label: "Breathe Out" },
    { phase: "rest", durationSeconds: 2, label: "Rest" }
  ],
  energize: [
    { phase: "inhale", durationSeconds: 4, label: "Breathe In" },
    { phase: "exhale", durationSeconds: 4, label: "Breathe Out" }
  ],
  box: [
    { phase: "inhale", durationSeconds: 4, label: "Breathe In" },
    { phase: "hold", durationSeconds: 4, label: "Hold" },
    { phase: "exhale", durationSeconds: 4, label: "Breathe Out" },
    { phase: "rest", durationSeconds: 4, label: "Rest" }
  ]
};
function getLevel(totalXp) {
  return Math.floor(totalXp / 100) + 1;
}
function getXpToNextLevel(totalXp) {
  const currentLevelXp = (getLevel(totalXp) - 1) * 100;
  return totalXp - currentLevelXp;
}
function getLevelProgress(totalXp) {
  return getXpToNextLevel(totalXp) / 100 * 100;
}
function getTimeGreeting() {
  const hour = (/* @__PURE__ */ new Date()).getHours();
  if (hour >= 5 && hour < 12) return { text: "Good Morning", emoji: "🌅" };
  if (hour >= 12 && hour < 17) return { text: "Good Afternoon", emoji: "🌄" };
  if (hour >= 17 && hour < 21) return { text: "Good Evening", emoji: "🌆" };
  return { text: "Good Night", emoji: "🌙" };
}
const MOOD_EMOJIS = {
  1: "😔",
  2: "😐",
  3: "😊",
  4: "😄",
  5: "🔥"
};
const MOOD_LABELS = {
  1: "Low",
  2: "Neutral",
  3: "Good",
  4: "Great",
  5: "Energized"
};
const NAV_ITEMS = [
  {
    route: ROUTES.HOME,
    label: "Home",
    Icon: House,
    animation: "animate-pulse-glow"
  },
  {
    route: ROUTES.HEALTH,
    label: "Health",
    Icon: Heart,
    animation: "animate-breathing"
  },
  {
    route: ROUTES.FITNESS,
    label: "Fitness",
    Icon: Dumbbell,
    animation: "animate-wave"
  },
  {
    route: ROUTES.MEDITATION,
    label: "Calm",
    Icon: Brain,
    animation: "animate-breathing"
  },
  {
    route: ROUTES.PROFILE,
    label: "Profile",
    Icon: User,
    animation: "animate-float"
  }
];
function BottomNav() {
  const router = useRouter();
  const pathname = router.state.location.pathname;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "nav",
    {
      className: "fixed bottom-0 left-0 right-0 z-40 safe-pb",
      style: {
        background: "rgba(11, 15, 26, 0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(124, 77, 255, 0.15)"
      },
      "aria-label": "Main navigation",
      "data-ocid": "bottom-nav",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-around px-2 py-2 max-w-lg mx-auto", children: NAV_ITEMS.map(({ route, label, Icon: Icon2, animation }) => {
        const isActive = pathname === route || pathname.startsWith(`${route}/`);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => router.navigate({ to: route }),
            className: cn(
              "flex flex-col items-center gap-0.5 px-3 py-2 rounded-2xl transition-all duration-200",
              "min-w-0 min-h-[52px]",
              isActive ? "text-primary" : "text-muted-foreground hover:text-foreground/70"
            ),
            "aria-label": label,
            "aria-current": isActive ? "page" : void 0,
            "data-ocid": `nav-${label.toLowerCase()}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: cn(
                    "flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-200",
                    isActive ? "bg-primary/15 shadow-glow-sm" : "bg-transparent"
                  ),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Icon2,
                    {
                      className: cn(
                        "w-5 h-5 transition-all duration-200",
                        isActive && animation
                      ),
                      strokeWidth: isActive ? 2.5 : 1.8,
                      style: isActive ? {
                        filter: "drop-shadow(0 0 6px oklch(0.62 0.22 270 / 0.7))"
                      } : {}
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "text-[10px] font-medium font-body transition-all duration-200",
                    isActive ? "opacity-100" : "opacity-60"
                  ),
                  children: label
                }
              ),
              isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute bottom-1.5 w-1 h-1 rounded-full",
                  style: {
                    background: "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                    boxShadow: "0 0 6px oklch(0.62 0.22 270 / 0.8)"
                  }
                }
              )
            ]
          },
          route
        );
      }) })
    }
  );
}
export {
  Brain as B,
  Dumbbell as D,
  Heart as H,
  MOOD_LABELS as M,
  PREMIUM_PRICE_MONTHLY as P,
  ROUTES as R,
  TRIAL_DURATION_DAYS as T,
  WATER_QUICK_OPTIONS as W,
  XP_PREMIUM_UNLOCK_COST as X,
  BottomNav as a,
  MOOD_EMOJIS as b,
  createLucideIcon as c,
  BREATHING_PATTERNS as d,
  getLevel as e,
  getXpToNextLevel as f,
  getTimeGreeting as g,
  getLevelProgress as h,
  DAILY_TASKS as i,
  XP_STORAGE_KEY as j
};
