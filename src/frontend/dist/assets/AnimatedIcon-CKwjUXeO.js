import { j as jsxRuntimeExports, e as cn } from "./index-72IJiV0A.js";
const sizeMap = {
  sm: "w-8 h-8 text-base",
  md: "w-10 h-10 text-xl",
  lg: "w-14 h-14 text-2xl",
  xl: "w-16 h-16 text-3xl"
};
const colorMap = {
  primary: "text-primary",
  accent: "text-accent",
  success: "text-green-400",
  warning: "text-yellow-400"
};
const animationMap = {
  breathing: "animate-breathing",
  float: "animate-float",
  "pulse-glow": "animate-pulse-glow",
  wave: "animate-wave",
  "spin-slow": "animate-spin-slow",
  "streak-pulse": "animate-streak-pulse",
  none: ""
};
function AnimatedIcon({
  children,
  animation = "pulse-glow",
  className,
  size = "md",
  delay = 0,
  color,
  "data-ocid": dataOcid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn(
        "flex items-center justify-center rounded-2xl",
        sizeMap[size],
        color && colorMap[color],
        animationMap[animation],
        className
      ),
      style: delay ? { animationDelay: `${delay}s` } : void 0,
      "data-ocid": dataOcid,
      children
    }
  );
}
function GlowIcon({
  children,
  animation = "pulse-glow",
  className,
  size = "md",
  delay = 0,
  variant = "primary"
}) {
  const bgMap = {
    primary: "bg-primary/15 border border-primary/25",
    accent: "bg-accent/15 border border-accent/25",
    green: "bg-green-500/15 border border-green-500/25",
    yellow: "bg-yellow-500/15 border border-yellow-500/25"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    AnimatedIcon,
    {
      animation,
      size,
      delay,
      className: cn(bgMap[variant], className),
      children
    }
  );
}
export {
  GlowIcon as G
};
