import { u as useNavigate, d as useGetProfile, i as useUpdateProfile, r as reactExports, j as jsxRuntimeExports, e as cn } from "./index-72IJiV0A.js";
import { toast as ue } from "./index-D0XIDZDC.js";
import { c as createLucideIcon, R as ROUTES, a as BottomNav, e as getLevel, T as TRIAL_DURATION_DAYS } from "./BottomNav-Bf5OJ_Ex.js";
import { G as GlassCard } from "./GlassCard-BJRmFd11.js";
import { S as StreakBadge, X as XPBar } from "./XPBar-DaZT0HM7.js";
import { u as useAuth } from "./useAuth-CeAobTRa.js";
import { a as useTotalXp, b as useStreak } from "./useXP-JaA3v6yD.js";
import { A as ArrowLeft } from "./arrow-left-CIpu66Ye.js";
import { m as motion } from "./proxy-CY5XdeXb.js";
import { C as Camera } from "./camera-ByK5EZFI.js";
import { T as Trophy } from "./trophy-DmGw_QBJ.js";
import { L as Lock } from "./lock-COvUsu3m.js";
import "./date-C_C6dkOA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const CircleHelp = createLucideIcon("circle-help", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ]
];
const PenLine = createLucideIcon("pen-line", __iconNode$3);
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
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Settings = createLucideIcon("settings", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode);
const ACHIEVEMENTS = [
  { id: "7_day_streak", label: "7 Day Streak", emoji: "🔥" },
  { id: "glow_up", label: "Glow Up Started", emoji: "✨" },
  { id: "fitness_beast", label: "Fitness Beast", emoji: "💪" },
  { id: "hydration_hero", label: "Hydration Hero", emoji: "💧" },
  { id: "zen_master", label: "Zen Master", emoji: "🧘" },
  { id: "skin_glow", label: "Skin Glow Up", emoji: "🌟" }
];
const GOAL_LABELS = {
  fat_loss: "Fat Loss",
  muscle_gain: "Muscle Gain",
  six_pack: "Six Pack",
  chest_focus: "Chest Focus",
  endurance: "Endurance",
  flexibility: "Flexibility",
  general: "General Fitness"
};
function getTrialInfo(trialStartDate) {
  if (!trialStartDate)
    return { daysRemaining: TRIAL_DURATION_DAYS, isExpired: false };
  const start = new Date(trialStartDate).getTime();
  const elapsed = Math.floor((Date.now() - start) / (1e3 * 60 * 60 * 24));
  const remaining = Math.max(0, TRIAL_DURATION_DAYS - elapsed);
  return { daysRemaining: remaining, isExpired: remaining === 0 };
}
function EditModal({
  displayName,
  height,
  weight,
  goal,
  onSave,
  onClose
}) {
  const [name, setName] = reactExports.useState(displayName);
  const [h, setH] = reactExports.useState((height == null ? void 0 : height.toString()) ?? "");
  const [w, setW] = reactExports.useState((weight == null ? void 0 : weight.toString()) ?? "");
  const [g, setG] = reactExports.useState(goal ?? "general");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-end justify-center",
      style: { background: "rgba(0,0,0,0.65)" },
      onClick: onClose,
      onKeyDown: (e) => e.key === "Escape" && onClose(),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { y: "100%" },
          animate: { y: 0 },
          transition: { type: "spring", damping: 28 },
          className: "w-full max-w-lg rounded-t-3xl p-6 flex flex-col gap-4",
          style: {
            background: "oklch(0.13 0.01 264)",
            border: "1px solid rgba(255,255,255,0.1)"
          },
          onClick: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold font-display text-foreground", children: "Edit Profile" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "profile-edit-name",
                    className: "text-xs text-muted-foreground font-body mb-1 block",
                    children: "Display Name"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "profile-edit-name",
                    value: name,
                    onChange: (e) => setName(e.target.value),
                    className: "w-full h-11 rounded-2xl px-4 text-sm font-body text-foreground outline-none",
                    style: {
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.12)"
                    },
                    "data-ocid": "edit-name-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "profile-edit-height",
                      className: "text-xs text-muted-foreground font-body mb-1 block",
                      children: "Height (cm)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "profile-edit-height",
                      value: h,
                      onChange: (e) => setH(e.target.value),
                      type: "number",
                      className: "w-full h-11 rounded-2xl px-4 text-sm font-body text-foreground outline-none",
                      style: {
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.12)"
                      },
                      "data-ocid": "edit-height-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "profile-edit-weight",
                      className: "text-xs text-muted-foreground font-body mb-1 block",
                      children: "Weight (kg)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "profile-edit-weight",
                      value: w,
                      onChange: (e) => setW(e.target.value),
                      type: "number",
                      className: "w-full h-11 rounded-2xl px-4 text-sm font-body text-foreground outline-none",
                      style: {
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.12)"
                      },
                      "data-ocid": "edit-weight-input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "profile-edit-goal",
                    className: "text-xs text-muted-foreground font-body mb-1 block",
                    children: "Fitness Goal"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    id: "profile-edit-goal",
                    value: g,
                    onChange: (e) => setG(e.target.value),
                    className: "w-full h-11 rounded-2xl px-4 text-sm font-body text-foreground outline-none",
                    style: {
                      background: "oklch(0.13 0.01 264)",
                      border: "1px solid rgba(255,255,255,0.12)"
                    },
                    "data-ocid": "edit-goal-select",
                    children: Object.keys(GOAL_LABELS).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: k, children: GOAL_LABELS[k] }, k))
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  className: "flex-1 h-12 rounded-2xl text-sm font-display font-medium text-muted-foreground transition-all active:scale-95",
                  style: {
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)"
                  },
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => onSave({
                    displayName: name.trim() || displayName,
                    heightCm: h ? Number(h) : void 0,
                    weightKg: w ? Number(w) : void 0,
                    goalType: g
                  }),
                  className: "flex-1 h-12 btn-primary text-sm",
                  "data-ocid": "edit-save-btn",
                  children: "Save Changes"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function ProfilePage() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { data: profile } = useGetProfile();
  const { mutate: updateProfile } = useUpdateProfile();
  const totalXp = useTotalXp();
  const streak = useStreak();
  const level = getLevel(totalXp);
  const fileInputRef = reactExports.useRef(null);
  const [showEdit, setShowEdit] = reactExports.useState(false);
  const displayName = (profile == null ? void 0 : profile.displayName) ?? "Aura User";
  const { daysRemaining, isExpired } = getTrialInfo(profile == null ? void 0 : profile.trialStartDate);
  const achievements = ACHIEVEMENTS.map((a) => ({
    ...a,
    unlocked: a.id === "7_day_streak" ? streak >= 7 : a.id === "glow_up" ? totalXp >= 50 : a.id === "fitness_beast" ? totalXp >= 100 : a.id === "hydration_hero" ? streak >= 3 : a.id === "zen_master" ? totalXp >= 75 : totalXp >= 150
  }));
  function handleShare() {
    const text = `My AuraFlow Today — Level ${level} · ${totalXp} XP · ${streak} day streak. Transform yourself daily.`;
    if (navigator.share) {
      navigator.share({ title: "My Aura Today 🌊", text }).catch(() => null);
    } else {
      navigator.clipboard.writeText(text).then(() => ue.success("Aura card copied to clipboard 🌊"));
    }
  }
  const settingsItems = [
    { Icon: Shield, label: "Privacy" },
    { Icon: CircleHelp, label: "Help" },
    { Icon: Settings, label: "Settings" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh pb-24",
      style: {
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)"
      },
      "data-ocid": "profile-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 pt-safe pt-6 pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: ROUTES.HOME }),
              className: "w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90",
              style: { background: "rgba(255,255,255,0.06)" },
              "aria-label": "Go back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 text-muted-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold font-display text-foreground", children: "Profile" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setShowEdit(true),
              className: "w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90",
              style: { background: "rgba(255,255,255,0.06)" },
              "aria-label": "Edit profile",
              "data-ocid": "profile-edit-btn",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-4 h-4 text-muted-foreground" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 flex flex-col gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              className: "flex flex-col items-center gap-3 py-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      var _a;
                      return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                    },
                    className: "relative w-20 h-20 rounded-full flex items-center justify-center overflow-hidden transition-all active:scale-95",
                    style: {
                      border: "2px solid oklch(0.62 0.22 270 / 0.5)",
                      background: "rgba(124,77,255,0.15)",
                      boxShadow: "0 0 24px oklch(0.62 0.22 270 / 0.3)"
                    },
                    "aria-label": "Change profile picture",
                    "data-ocid": "profile-avatar",
                    children: [
                      (profile == null ? void 0 : profile.avatarUrl) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: profile.avatarUrl,
                          alt: `${displayName} avatar`,
                          className: "w-full h-full object-cover"
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-3xl font-bold font-display animate-breathing",
                          style: { display: "inline-block" },
                          children: displayName.charAt(0).toUpperCase()
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center",
                          style: {
                            background: "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-3 h-3 text-white" })
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "profile-photo-upload", className: "sr-only", children: "Upload profile picture" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "profile-photo-upload",
                    ref: fileInputRef,
                    type: "file",
                    accept: "image/*",
                    className: "sr-only",
                    "data-ocid": "profile-upload",
                    onChange: (e) => {
                      var _a;
                      const file = (_a = e.target.files) == null ? void 0 : _a[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = (ev) => {
                        var _a2;
                        const avatarUrl = (_a2 = ev.target) == null ? void 0 : _a2.result;
                        updateProfile({ avatarUrl });
                        ue.success("Profile picture updated ✨");
                      };
                      reader.readAsDataURL(file);
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-display text-foreground", children: displayName }),
                  (profile == null ? void 0 : profile.username) && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body", children: [
                    "@",
                    profile.username
                  ] }),
                  (profile == null ? void 0 : profile.goalType) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "inline-block mt-1 text-xs px-3 py-0.5 rounded-full font-body",
                      style: {
                        background: "rgba(0,229,255,0.1)",
                        color: "oklch(0.68 0.21 188)",
                        border: "1px solid rgba(0,229,255,0.2)"
                      },
                      children: GOAL_LABELS[profile.goalType]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex gap-1 rounded-2xl px-4 py-3 w-full justify-around",
                    style: {
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)"
                    },
                    children: [
                      {
                        value: `Lv ${level}`,
                        label: "Level",
                        color: "oklch(0.62 0.22 270)"
                      },
                      {
                        value: String(totalXp),
                        label: "Total XP",
                        color: "oklch(0.62 0.22 270)"
                      },
                      {
                        value: `${streak}d`,
                        label: "Streak",
                        color: "oklch(0.65 0.19 45)"
                      }
                    ].map(({ value, label, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold font-display", style: { color }, children: value }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-body", children: label })
                    ] }, label))
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.1 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Level Progress" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StreakBadge, { streak, size: "sm" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(XPBar, { totalXp })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.15 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => navigate({ to: ROUTES.PREMIUM }),
                  className: "w-full rounded-2xl p-4 flex items-center gap-3 transition-all active:scale-95",
                  style: {
                    background: (profile == null ? void 0 : profile.isPremium) ? "linear-gradient(135deg, oklch(0.68 0.21 188 / 0.18), oklch(0.62 0.22 270 / 0.18))" : isExpired ? "rgba(255,80,80,0.08)" : "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.18), oklch(0.68 0.21 188 / 0.18))",
                    border: (profile == null ? void 0 : profile.isPremium) ? "1px solid oklch(0.68 0.21 188 / 0.35)" : isExpired ? "1px solid rgba(255,80,80,0.25)" : "1px solid oklch(0.62 0.22 270 / 0.3)"
                  },
                  "data-ocid": "profile-premium-cta",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-2xl animate-streak-pulse",
                        style: { display: "inline-block" },
                        children: (profile == null ? void 0 : profile.isPremium) ? "👑" : isExpired ? "🔒" : "💎"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 text-left", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: (profile == null ? void 0 : profile.isPremium) ? "Premium Active" : isExpired ? "Trial Expired" : "Free Trial" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: (profile == null ? void 0 : profile.isPremium) ? "Full AI access unlocked" : isExpired ? "Upgrade to continue → ₹99/mo or 150 XP/wk" : `${daysRemaining} days remaining · ₹99/mo after` })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground ml-auto text-lg", children: "›" })
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.2 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", "data-ocid": "achievements", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 text-primary animate-pulse-glow" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Achievements" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground font-body", children: [
                    achievements.filter((a) => a.unlocked).length,
                    "/",
                    achievements.length
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: achievements.map(({ id, label, emoji, unlocked }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: cn(
                      "flex flex-col items-center gap-1 p-2.5 rounded-xl transition-all",
                      unlocked ? "opacity-100" : "opacity-30"
                    ),
                    style: {
                      background: unlocked ? "rgba(124,77,255,0.1)" : "rgba(255,255,255,0.03)",
                      border: unlocked ? "1px solid rgba(124,77,255,0.25)" : "1px solid transparent",
                      boxShadow: unlocked ? "0 0 12px oklch(0.62 0.22 270 / 0.15)" : "none"
                    },
                    "data-ocid": `achievement-${id}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: cn("text-2xl", unlocked && "animate-breathing"),
                          style: { display: "inline-block" },
                          children: emoji
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] text-center text-muted-foreground font-body leading-tight", children: label }),
                      !unlocked && /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3 text-muted-foreground/50" })
                    ]
                  },
                  id
                )) })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.25 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: handleShare,
                  className: "w-full py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95",
                  style: {
                    background: "rgba(0,229,255,0.06)",
                    border: "1px solid rgba(0,229,255,0.2)"
                  },
                  "data-ocid": "profile-share-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Share2,
                      {
                        className: "w-4 h-4",
                        style: { color: "oklch(0.68 0.21 188)" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-sm font-medium font-body",
                        style: { color: "oklch(0.68 0.21 188)" },
                        children: "Share Your Aura Today 🌊"
                      }
                    )
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.3 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: [
                { label: "Leaderboard", emoji: "🏆", to: ROUTES.LEADERBOARD },
                { label: "Daily Content", emoji: "📚", to: ROUTES.CONTENT },
                { label: "Mini Games", emoji: "🎮", to: ROUTES.GAMES }
              ].map(({ label, emoji, to }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                GlassCard,
                {
                  hover: true,
                  glow: "primary",
                  onClick: () => navigate({ to }),
                  "data-ocid": `profile-link-${label.toLowerCase().replace(/\s/g, "-")}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: emoji }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium font-body text-foreground", children: label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground ml-auto", children: "›" })
                  ] })
                },
                label
              )) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 0.35 },
              className: "flex gap-2",
              children: settingsItems.map(({ Icon, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "flex-1 py-3 rounded-2xl flex flex-col items-center gap-1 transition-all active:scale-95",
                  style: {
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)"
                  },
                  "data-ocid": `profile-${label.toLowerCase()}-btn`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-muted-foreground" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground font-body", children: label })
                  ]
                },
                label
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 0.4 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => logout(),
                  className: "w-full py-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95",
                  style: {
                    background: "rgba(255,80,80,0.07)",
                    border: "1px solid rgba(255,80,80,0.2)"
                  },
                  "data-ocid": "logout-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4 text-destructive" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium font-body text-destructive", children: "Log Out" })
                  ]
                }
              )
            }
          )
        ] }),
        showEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(
          EditModal,
          {
            displayName,
            height: profile == null ? void 0 : profile.heightCm,
            weight: profile == null ? void 0 : profile.weightKg,
            goal: profile == null ? void 0 : profile.goalType,
            onClose: () => setShowEdit(false),
            onSave: (vals) => {
              updateProfile(vals);
              setShowEdit(false);
              ue.success("Profile updated ✨");
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
      ]
    }
  );
}
export {
  ProfilePage as default
};
