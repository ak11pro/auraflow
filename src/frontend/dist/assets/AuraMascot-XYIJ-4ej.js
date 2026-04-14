import { r as reactExports, j as jsxRuntimeExports, e as cn } from "./index-72IJiV0A.js";
function AuraMascot({
  size = 140,
  isPasswordMode = false,
  isError = false,
  isSuccess = false,
  className,
  animate = true
}) {
  const eyeRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!eyeRef.current) return;
    const scaleY = isPasswordMode ? 0.05 : 1;
    eyeRef.current.style.transition = "transform 0.2s ease-in-out";
    eyeRef.current.style.transformOrigin = "center";
    eyeRef.current.style.transform = `scaleY(${scaleY})`;
  }, [isPasswordMode]);
  const orbColor = isError ? "oklch(0.62 0.25 25)" : isSuccess ? "oklch(0.68 0.21 150)" : "oklch(0.62 0.22 270)";
  const glowColor = isError ? "rgba(255, 80, 80, 0.5)" : isSuccess ? "rgba(0, 229, 150, 0.5)" : "rgba(124, 77, 255, 0.5)";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "relative flex items-center justify-center",
        animate && "animate-float",
        className
      ),
      style: { width: size, height: size },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 rounded-full animate-pulse-glow",
            style: {
              background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
              transform: "scale(1.4)",
              filter: "blur(8px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute rounded-full border border-primary/20",
            style: {
              width: size * 1.3,
              height: size * 1.3,
              animation: "spin-slow 8s linear infinite"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute w-2 h-2 rounded-full bg-accent",
                style: {
                  top: "2px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  boxShadow: "0 0 8px rgba(0, 229, 255, 0.8)"
                }
              }
            )
          }
        ),
        [0, 60, 120, 200, 280, 340].map((deg, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute w-1.5 h-1.5 rounded-full",
            style: {
              background: i % 2 === 0 ? "rgba(124, 77, 255, 0.8)" : "rgba(0, 229, 255, 0.8)",
              top: "50%",
              left: "50%",
              transform: `rotate(${deg}deg) translateX(${size * 0.6}px) translateY(-50%)`,
              animation: `particle-float ${3 + i * 0.5}s ease-in-out ${i * 0.3}s infinite`
            }
          },
          deg
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            width: size,
            height: size,
            viewBox: "0 0 100 100",
            className: cn("relative z-10", animate && "animate-breathing"),
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("radialGradient", { id: "orbGradient", cx: "40%", cy: "35%", r: "60%", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "rgba(200, 180, 255, 0.9)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "40%", stopColor: orbColor }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "rgba(40, 20, 80, 0.95)" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("radialGradient", { id: "glowGrad", cx: "50%", cy: "50%", r: "50%", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: glowColor, stopOpacity: "0.6" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: glowColor, stopOpacity: "0" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("filter", { id: "orbBlur", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("feGaussianBlur", { stdDeviation: "1.5", result: "blur" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("feMerge", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("feMergeNode", { in: "blur" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("feMergeNode", { in: "SourceGraphic" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("filter", { id: "softGlow", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("feGaussianBlur", { stdDeviation: "3", result: "coloredBlur" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("feMerge", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("feMergeNode", { in: "coloredBlur" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("feMergeNode", { in: "SourceGraphic" })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "50", cy: "50", r: "48", fill: "url(#glowGrad)", opacity: "0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  cx: "50",
                  cy: "50",
                  r: "40",
                  fill: "url(#orbGradient)",
                  filter: "url(#orbBlur)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "38", cy: "33", rx: "10", ry: "8", fill: "rgba(255,255,255,0.25)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "35", cy: "30", rx: "4", ry: "3", fill: "rgba(255,255,255,0.4)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { ref: eyeRef, style: { transformOrigin: "50px 52px" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "ellipse",
                  {
                    cx: "37",
                    cy: "52",
                    rx: "5",
                    ry: "5.5",
                    fill: "rgba(10, 5, 30, 0.9)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "38.5", cy: "50.5", r: "1.5", fill: "white", opacity: "0.9" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "ellipse",
                  {
                    cx: "63",
                    cy: "52",
                    rx: "5",
                    ry: "5.5",
                    fill: "rgba(10, 5, 30, 0.9)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "64.5", cy: "50.5", r: "1.5", fill: "white", opacity: "0.9" })
              ] }),
              isError ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M 38 65 Q 50 60 62 65",
                  stroke: "rgba(255,80,80,0.8)",
                  strokeWidth: "2.5",
                  fill: "none",
                  strokeLinecap: "round"
                }
              ) : isSuccess ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M 38 62 Q 50 72 62 62",
                  stroke: "rgba(0,229,150,0.9)",
                  strokeWidth: "2.5",
                  fill: "none",
                  strokeLinecap: "round"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M 38 63 Q 50 70 62 63",
                  stroke: "rgba(200,180,255,0.8)",
                  strokeWidth: "2",
                  fill: "none",
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { filter: "url(#softGlow)", opacity: "0.8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: "18", y: "28", fontSize: "8", fill: "rgba(200,180,255,0.9)", children: "✦" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: "72", y: "22", fontSize: "6", fill: "rgba(0,229,255,0.9)", children: "✦" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: "78", y: "68", fontSize: "5", fill: "rgba(200,180,255,0.7)", children: "✦" })
              ] })
            ]
          }
        )
      ]
    }
  );
}
export {
  AuraMascot as A
};
