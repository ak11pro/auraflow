import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
  glow?: "primary" | "accent" | "none";
  padding?: "sm" | "md" | "lg";
  "data-ocid"?: string;
}

const paddingMap = {
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
};

const glowMap = {
  primary: "hover:shadow-glow hover:border-primary/30",
  accent: "hover:shadow-glow-accent hover:border-accent/30",
  none: "",
};

export function GlassCard({
  children,
  className,
  onClick,
  hover = false,
  glow = "none",
  padding = "md",
  "data-ocid": dataOcid,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-card",
        paddingMap[padding],
        hover && "glass-card-hover cursor-pointer",
        hover && glow !== "none" && glowMap[glow],
        onClick && "cursor-pointer",
        className,
      )}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") onClick();
            }
          : undefined
      }
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      data-ocid={dataOcid}
    >
      {children}
    </div>
  );
}
