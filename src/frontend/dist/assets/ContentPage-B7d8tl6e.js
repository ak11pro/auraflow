import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-72IJiV0A.js";
import { c as createLucideIcon, R as ROUTES, a as BottomNav } from "./BottomNav-Bf5OJ_Ex.js";
import { G as GlassCard } from "./GlassCard-BJRmFd11.js";
import { b as contentApi } from "./api-DcEjDksj.js";
import { A as ArrowLeft } from "./arrow-left-CIpu66Ye.js";
import { A as AnimatePresence } from "./index-BbX5prxg.js";
import { m as motion } from "./proxy-CY5XdeXb.js";
import { C as ChevronRight } from "./chevron-right-UIIUc9Bk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode);
const TABS = [
  { id: "quote", label: "Quotes", emoji: "✨", color: "oklch(0.62 0.22 270)" },
  {
    id: "speech",
    label: "Motivational",
    emoji: "🎤",
    color: "oklch(0.68 0.21 188)"
  },
  { id: "story", label: "Stories", emoji: "📖", color: "oklch(0.72 0.16 60)" }
];
const EXTRA_CONTENT = [
  {
    id: "q3",
    type: "quote",
    title: "The discipline to begin",
    body: "The secret of getting ahead is getting started. Every master was once a disaster.",
    author: "Mark Twain",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    tags: ["action", "start"]
  },
  {
    id: "q4",
    type: "quote",
    title: "Energy flows where intention goes",
    body: "What you think, you become. What you feel, you attract. What you imagine, you create.",
    author: "Buddha",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    tags: ["mindset", "manifestation"]
  },
  {
    id: "q5",
    type: "quote",
    title: "Your only competition",
    body: "Don't compare yourself to others. Compare yourself to the person you were yesterday.",
    author: "Jordan B. Peterson",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    tags: ["growth", "self"]
  },
  {
    id: "sp2",
    type: "speech",
    title: "Transform your morning ritual",
    body: "The first 30 minutes of your day define the rest of it. Champions don't wait for motivation — they create it through action. Wake up, hydrate, move your body, and set your intention. That ritual compounds into a different life within 6 months.",
    author: "AuraFlow AI",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    tags: ["morning", "habit"]
  },
  {
    id: "sp3",
    type: "speech",
    title: "Your body is listening",
    body: "Every thought you think is heard by every cell in your body. When you say 'I am strong', your nervous system responds. When you say 'I am tired', it obeys. Speak to yourself like someone who is becoming, not someone who is stuck. Watch your biology shift.",
    author: "AuraFlow AI",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    tags: ["mindset", "health"]
  },
  {
    id: "s3",
    type: "story",
    title: "Andrew Huberman's Protocol",
    body: "Stanford neuroscientist Andrew Huberman doesn't leave performance to chance. Every morning: sunlight within 30 minutes of waking, cold shower, structured exercise. Every evening: no screens after 10pm, same sleep time. The result? Elite cognitive performance sustained for decades.",
    author: "AuraFlow",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    tags: ["science", "routine"]
  },
  {
    id: "s4",
    type: "story",
    title: "Kobe Bryant's 4AM Sessions",
    body: "While others slept, Kobe Bryant was at the gym at 4AM — not because he had to, but because he loved mastery. By the time opponents woke up, Kobe had already completed 500 shots. Not talent. Not luck. Just relentless, daily action before the world was watching.",
    author: "AuraFlow",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    tags: ["discipline", "sports"]
  },
  {
    id: "s5",
    type: "story",
    title: "The Monk Who Healed His Skin",
    body: "A Zen monk in Kyoto treated severe psoriasis not with medication alone but with diet, meditation, and sleep discipline. His dermatologist was baffled. When stressed, skin inflames — the monk simply removed chronic stress from his body. Science now validates what he knew: inner calm creates outer glow.",
    author: "AuraFlow",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    tags: ["skin", "wellness"]
  }
];
function QuoteCard({
  item,
  onNext,
  onPrev,
  total,
  index
}) {
  const tabColor = item.type === "quote" ? "oklch(0.62 0.22 270)" : item.type === "speech" ? "oklch(0.68 0.21 188)" : "oklch(0.72 0.16 60)";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.95 },
      transition: { duration: 0.3 },
      className: "relative overflow-hidden rounded-3xl p-6 flex flex-col gap-4",
      style: {
        background: "linear-gradient(135deg, rgba(124,77,255,0.12), rgba(0,229,255,0.06))",
        border: `1px solid ${tabColor}33`,
        boxShadow: `0 0 32px ${tabColor}22`
      },
      "data-ocid": "featured-quote-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none",
            style: {
              background: `radial-gradient(circle, ${tabColor}18 0%, transparent 70%)`
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", style: { display: "inline-block" }, children: item.type === "quote" ? "💬" : item.type === "speech" ? "🎙️" : "📖" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-bold font-display text-foreground leading-snug mb-3", children: [
            '"',
            item.body,
            '"'
          ] }),
          item.author && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-body", style: { color: tabColor }, children: [
            "— ",
            item.author
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onPrev,
              className: "w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-90",
              style: {
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)"
              },
              "aria-label": "Previous",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4 text-muted-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: Array.from({ length: total }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-1.5 h-1.5 rounded-full transition-all",
              style: {
                background: i === index ? tabColor : "rgba(255,255,255,0.2)",
                transform: i === index ? "scale(1.3)" : "scale(1)"
              }
            },
            String(i)
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onNext,
              className: "w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-90",
              style: {
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)"
              },
              "aria-label": "Next",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground" })
            }
          )
        ] })
      ]
    },
    item.id
  );
}
function ContentPage() {
  const navigate = useNavigate();
  const [tab, setTab] = reactExports.useState("quote");
  const [featuredIdx, setFeaturedIdx] = reactExports.useState(0);
  const allContent = reactExports.useMemo(
    () => [...contentApi.getAll(), ...EXTRA_CONTENT],
    []
  );
  const filtered = reactExports.useMemo(
    () => allContent.filter((c) => c.type === tab),
    [allContent, tab]
  );
  const featured = filtered[featuredIdx] ?? filtered[0];
  const remaining = filtered.filter((_, i) => i !== featuredIdx);
  function goNext() {
    setFeaturedIdx((i) => (i + 1) % filtered.length);
  }
  function goPrev() {
    setFeaturedIdx((i) => (i - 1 + filtered.length) % filtered.length);
  }
  const activeTab = TABS.find((t) => t.id === tab);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh pb-24",
      style: {
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)"
      },
      "data-ocid": "content-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 pt-safe pt-6 pb-3", children: [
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold font-display text-foreground", children: "Daily Wisdom" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-2 px-4 mb-5 overflow-x-auto scrollbar-none",
            "data-ocid": "content-tabs",
            children: TABS.map(({ id, label, emoji, color }) => {
              const isActive = tab === id;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setTab(id);
                    setFeaturedIdx(0);
                  },
                  className: "flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium font-body flex-shrink-0 transition-all active:scale-95",
                  style: isActive ? {
                    background: "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                    color: "white",
                    boxShadow: "0 0 14px oklch(0.62 0.22 270 / 0.4)"
                  } : {
                    background: "rgba(255,255,255,0.05)",
                    color,
                    border: `1px solid ${color}33`
                  },
                  "data-ocid": `content-tab-${id}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: emoji }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
                  ]
                },
                id
              );
            })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 flex flex-col gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: activeTab.emoji }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: activeTab.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "ml-auto text-xs px-2 py-0.5 rounded-full font-body",
                style: {
                  background: `${activeTab.color}20`,
                  color: activeTab.color
                },
                children: [
                  filtered.length,
                  " items"
                ]
              }
            )
          ] }),
          featured && /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            QuoteCard,
            {
              item: featured,
              onNext: goNext,
              onPrev: goPrev,
              total: filtered.length,
              index: featuredIdx
            },
            tab + featuredIdx
          ) }),
          remaining.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold font-display text-muted-foreground uppercase tracking-wider", children: [
              "More ",
              activeTab.label
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: remaining.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: i * 0.06 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  GlassCard,
                  {
                    padding: "md",
                    hover: true,
                    glow: "primary",
                    onClick: () => setFeaturedIdx(filtered.indexOf(item)),
                    "data-ocid": `content-item-${item.id}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold font-display text-foreground", children: item.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground/70 font-body leading-relaxed line-clamp-2", children: item.body }),
                      item.author && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground font-body", children: [
                        "— ",
                        item.author
                      ] }),
                      item.tags && item.tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 flex-wrap", children: item.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: "text-[9px] px-2 py-0.5 rounded-full font-body",
                          style: {
                            background: `${activeTab.color}15`,
                            color: activeTab.color,
                            border: `1px solid ${activeTab.color}25`
                          },
                          children: [
                            "#",
                            tag
                          ]
                        },
                        tag
                      )) })
                    ] })
                  }
                )
              },
              item.id
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
      ]
    }
  );
}
export {
  ContentPage as default
};
