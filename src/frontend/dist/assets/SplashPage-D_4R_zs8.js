import { u as useNavigate, a as useAppStore, r as reactExports, j as jsxRuntimeExports } from "./index-72IJiV0A.js";
import { A as AuraMascot } from "./AuraMascot-XYIJ-4ej.js";
const PARTICLES = [
  { x: 8, y: 12, size: 3, color: "rgba(124,77,255,0.8)", dur: 4.2, delay: 0 },
  { x: 22, y: 78, size: 2, color: "rgba(0,229,255,0.7)", dur: 5.1, delay: 0.4 },
  { x: 85, y: 20, size: 3, color: "rgba(0,229,255,0.6)", dur: 4.8, delay: 0.8 },
  {
    x: 91,
    y: 65,
    size: 2,
    color: "rgba(124,77,255,0.7)",
    dur: 6,
    delay: 0.2
  },
  {
    x: 14,
    y: 44,
    size: 2,
    color: "rgba(200,180,255,0.5)",
    dur: 5.5,
    delay: 1
  },
  {
    x: 75,
    y: 88,
    size: 3,
    color: "rgba(124,77,255,0.6)",
    dur: 4.4,
    delay: 0.6
  },
  { x: 50, y: 92, size: 2, color: "rgba(0,229,255,0.5)", dur: 5.8, delay: 1.2 },
  {
    x: 38,
    y: 8,
    size: 2,
    color: "rgba(200,180,255,0.6)",
    dur: 4.6,
    delay: 0.3
  },
  {
    x: 62,
    y: 15,
    size: 3,
    color: "rgba(124,77,255,0.5)",
    dur: 5.2,
    delay: 0.9
  },
  { x: 95, y: 42, size: 2, color: "rgba(0,229,255,0.8)", dur: 4, delay: 0.5 },
  { x: 5, y: 60, size: 2, color: "rgba(124,77,255,0.6)", dur: 6.2, delay: 1.4 },
  { x: 30, y: 55, size: 3, color: "rgba(0,229,255,0.4)", dur: 5.4, delay: 0.7 },
  {
    x: 70,
    y: 50,
    size: 2,
    color: "rgba(200,180,255,0.7)",
    dur: 4.9,
    delay: 1.1
  },
  {
    x: 45,
    y: 30,
    size: 2,
    color: "rgba(124,77,255,0.5)",
    dur: 5.7,
    delay: 0.15
  },
  { x: 80, y: 75, size: 3, color: "rgba(0,229,255,0.6)", dur: 4.3, delay: 1.3 }
];
function SplashPage() {
  const navigate = useNavigate();
  const { splashDone, setSplashDone } = useAppStore();
  const textRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (splashDone) {
      navigate({ to: "/login" });
      return;
    }
    const textTimer = setTimeout(() => {
      if (textRef.current) {
        textRef.current.style.opacity = "1";
        textRef.current.style.transform = "translateY(0)";
      }
    }, 600);
    const navTimer = setTimeout(() => {
      setSplashDone(true);
      navigate({ to: "/login" });
    }, 2800);
    return () => {
      clearTimeout(textTimer);
      clearTimeout(navTimer);
    };
  }, [navigate, splashDone, setSplashDone]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 flex flex-col items-center justify-center overflow-hidden",
      style: {
        background: "linear-gradient(160deg, #0B0F1A 0%, #0D1128 50%, #0B1530 100%)"
      },
      "data-ocid": "splash-screen",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 70% 50% at 50% 45%, rgba(124,77,255,0.22) 0%, rgba(0,229,255,0.06) 55%, transparent 80%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-0 left-0 right-0 h-64 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(0,229,255,0.07) 0%, transparent 70%)"
            }
          }
        ),
        PARTICLES.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute rounded-full pointer-events-none",
            style: {
              width: `${p.size}px`,
              height: `${p.size}px`,
              background: p.color,
              top: `${p.y}%`,
              left: `${p.x}%`,
              animation: `particle-float ${p.dur}s ease-in-out ${p.delay}s infinite`,
              filter: "blur(0.5px)"
            }
          },
          `splash-particle-${p.x}-${p.y}`
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "relative z-10 animate-scale-in",
            style: { animationDelay: "0.1s" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(AuraMascot, { size: 160, animate: true })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: textRef,
            className: "relative z-10 flex flex-col items-center gap-2 mt-8",
            style: {
              opacity: 0,
              transform: "translateY(16px)",
              transition: "opacity 0.6s ease-out, transform 0.6s cubic-bezier(0.34,1.56,0.64,1)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "h1",
                {
                  className: "text-4xl font-bold font-display tracking-tight",
                  style: {
                    background: "linear-gradient(135deg, #ffffff 0%, oklch(0.62 0.22 270) 50%, oklch(0.68 0.21 188) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    filter: "drop-shadow(0 0 20px rgba(124,77,255,0.5))"
                  },
                  children: [
                    "AuraFlow",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          WebkitTextFillColor: "oklch(0.68 0.21 188)",
                          filter: "drop-shadow(0 0 8px rgba(0,229,255,0.8))"
                        },
                        children: "✦"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-sm font-body",
                  style: { color: "rgba(160,167,192,0.9)", letterSpacing: "0.08em" },
                  children: "Transform Yourself Daily"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "relative z-10 mt-12 w-48 h-0.5 rounded-full overflow-hidden",
            style: { background: "rgba(255,255,255,0.07)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full rounded-full",
                style: {
                  background: "linear-gradient(90deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188), oklch(0.68 0.21 188 / 0.4))",
                  boxShadow: "0 0 12px oklch(0.62 0.22 270 / 0.7), 0 0 4px oklch(0.68 0.21 188 / 0.6)",
                  animation: "splash-loading-bar 2.4s ease-in-out forwards"
                }
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes splash-loading-bar {
          0% { width: 0%; opacity: 0; }
          5% { opacity: 1; }
          30% { width: 38%; }
          65% { width: 68%; }
          90% { width: 94%; }
          100% { width: 100%; opacity: 0.6; }
        }
        @keyframes particle-float {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.6; }
          25% { transform: translateY(-12px) translateX(4px); opacity: 1; }
          50% { transform: translateY(-6px) translateX(-6px); opacity: 0.7; }
          75% { transform: translateY(-16px) translateX(2px); opacity: 0.9; }
        }
      ` })
      ]
    }
  );
}
export {
  SplashPage as default
};
