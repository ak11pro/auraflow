import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type AnimationType =
  | "breathing"
  | "float"
  | "pulse-glow"
  | "wave"
  | "spin-slow"
  | "streak-pulse"
  | "none";

interface AnimatedIconProps {
  children: ReactNode;
  animation?: AnimationType;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  delay?: number;
  color?: "primary" | "accent" | "success" | "warning";
  "data-ocid"?: string;
}

const sizeMap = {
  sm: "w-8 h-8 text-base",
  md: "w-10 h-10 text-xl",
  lg: "w-14 h-14 text-2xl",
  xl: "w-16 h-16 text-3xl",
};

const colorMap = {
  primary: "text-primary",
  accent: "text-accent",
  success: "text-green-400",
  warning: "text-yellow-400",
};

const animationMap: Record<AnimationType, string> = {
  breathing: "animate-breathing",
  float: "animate-float",
  "pulse-glow": "animate-pulse-glow",
  wave: "animate-wave",
  "spin-slow": "animate-spin-slow",
  "streak-pulse": "animate-streak-pulse",
  none: "",
};

export function AnimatedIcon({
  children,
  animation = "pulse-glow",
  className,
  size = "md",
  delay = 0,
  color,
  "data-ocid": dataOcid,
}: AnimatedIconProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-2xl",
        sizeMap[size],
        color && colorMap[color],
        animationMap[animation],
        className,
      )}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
      data-ocid={dataOcid}
    >
      {children}
    </div>
  );
}

// Convenience wrapper with gradient background
export function GlowIcon({
  children,
  animation = "pulse-glow",
  className,
  size = "md",
  delay = 0,
  variant = "primary",
}: {
  children: ReactNode;
  animation?: AnimationType;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  delay?: number;
  variant?: "primary" | "accent" | "green" | "yellow";
}) {
  const bgMap = {
    primary: "bg-primary/15 border border-primary/25",
    accent: "bg-accent/15 border border-accent/25",
    green: "bg-green-500/15 border border-green-500/25",
    yellow: "bg-yellow-500/15 border border-yellow-500/25",
  };

  return (
    <AnimatedIcon
      animation={animation}
      size={size}
      delay={delay}
      className={cn(bgMap[variant], className)}
    >
      {children}
    </AnimatedIcon>
  );
}
