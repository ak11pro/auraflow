import { j as jsxRuntimeExports, e as cn } from "./index-72IJiV0A.js";
const paddingMap = {
  sm: "p-3",
  md: "p-4",
  lg: "p-6"
};
const glowMap = {
  primary: "hover:shadow-glow hover:border-primary/30",
  accent: "hover:shadow-glow-accent hover:border-accent/30",
  none: ""
};
function GlassCard({
  children,
  className,
  onClick,
  hover = false,
  glow = "none",
  padding = "md",
  "data-ocid": dataOcid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn(
        "glass-card",
        paddingMap[padding],
        hover && "glass-card-hover cursor-pointer",
        hover && glow !== "none" && glowMap[glow],
        onClick && "cursor-pointer",
        className
      ),
      onClick,
      onKeyDown: onClick ? (e) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      } : void 0,
      role: onClick ? "button" : void 0,
      tabIndex: onClick ? 0 : void 0,
      "data-ocid": dataOcid,
      children
    }
  );
}
export {
  GlassCard as G
};
