import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Droplets, Lightbulb, Plus, Target } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { BottomNav } from "../components/BottomNav";
import { GlassCard } from "../components/GlassCard";
import { waterApi } from "../lib/api";
import { ROUTES, WATER_QUICK_OPTIONS } from "../lib/constants";
import type { WaterLog } from "../types";

const AI_TIPS = [
  "Drinking water first thing in the morning kick-starts your metabolism by up to 25%. Try 500ml before breakfast. 💧",
  "Mild dehydration (1–2%) reduces cognitive performance and energy. Your brain is 75% water! 🧠",
  "Cold water burns slightly more calories as your body warms it — a bonus hydration benefit! ❄️",
  "Sipping water before each meal reduces calorie intake by helping you feel fuller faster. 🍽️",
  "Staying hydrated is the most powerful anti-aging skin habit you can build daily. ✨",
  "Muscles are 75% water — hydration increases strength, endurance, and recovery speed. 💪",
];

export default function WaterPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const qc = useQueryClient();
  const principalId = identity?.getPrincipal().toString() ?? "guest";
  const [customAmount, setCustomAmount] = useState("");
  const [ripple, setRipple] = useState(false);
  const rippleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const todayTip = AI_TIPS[new Date().getDay() % AI_TIPS.length];

  const { data: log } = useQuery<WaterLog>({
    queryKey: ["water", principalId],
    queryFn: () => waterApi.getToday(principalId),
    initialData: { date: "", entries: [], totalMl: 0, goalMl: 2500 },
  });

  const { mutate: addWater } = useMutation({
    mutationFn: (ml: number) =>
      Promise.resolve(waterApi.addEntry(principalId, ml)),
    onSuccess: (updated) => qc.setQueryData(["water", principalId], updated),
  });

  const handleAdd = useCallback(
    (ml: number) => {
      addWater(ml);
      setRipple(true);
      if (rippleTimer.current) clearTimeout(rippleTimer.current);
      rippleTimer.current = setTimeout(() => setRipple(false), 700);
    },
    [addWater],
  );

  useEffect(
    () => () => {
      if (rippleTimer.current) clearTimeout(rippleTimer.current);
    },
    [],
  );

  const pct = Math.min(100, Math.round((log.totalMl / log.goalMl) * 100));
  const glasses = Math.floor(log.totalMl / 250);
  const goalGlasses = Math.ceil(log.goalMl / 250);

  return (
    <div
      className="min-h-dvh pb-24"
      style={{
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)",
      }}
      data-ocid="water-page"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-safe pt-6 pb-4">
        <button
          type="button"
          onClick={() => navigate({ to: ROUTES.HEALTH })}
          className="w-8 h-8 rounded-full flex items-center justify-center transition-smooth active:scale-90"
          style={{ background: "rgba(255,255,255,0.06)" }}
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4 text-muted-foreground" />
        </button>
        <h1 className="text-xl font-bold font-display text-foreground flex items-center gap-2">
          <Droplets
            className="w-5 h-5 animate-pulse-glow"
            style={{ color: "oklch(0.68 0.21 188)" }}
          />
          Hydration
        </h1>
      </div>

      <div className="px-4 flex flex-col gap-5 items-center">
        {/* Water glass visual */}
        <div
          className="flex flex-col items-center gap-3"
          data-ocid="water-glass-visual"
        >
          <div className="mb-1 text-center">
            <p className="text-4xl font-bold font-display text-foreground">
              {pct}%
            </p>
            <p className="text-sm text-muted-foreground font-body">
              of daily goal
            </p>
          </div>

          <div
            className="relative w-44 h-64 rounded-3xl overflow-hidden"
            style={{
              background: "rgba(0,229,255,0.04)",
              border: "2px solid rgba(0,229,255,0.25)",
              boxShadow: pct > 0 ? "0 0 30px rgba(0,229,255,0.15)" : "none",
            }}
            data-ocid="water-glass"
          >
            {/* Ripple overlay */}
            {ripple && (
              <div
                className="absolute inset-0 z-20 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(0,229,255,0.35) 0%, transparent 70%)",
                  animation: "scale-in 0.6s ease-out forwards",
                }}
              />
            )}
            {/* Water fill */}
            <div
              className="absolute bottom-0 left-0 right-0"
              style={{
                height: `${pct}%`,
                background:
                  "linear-gradient(180deg, rgba(0,229,255,0.35) 0%, rgba(0,150,255,0.55) 100%)",
                boxShadow: "0 -6px 24px rgba(0,229,255,0.25)",
                transition: "height 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              {/* Animated wave top */}
              <div
                className="absolute -top-4 left-0 right-0 h-8"
                style={{
                  background: "rgba(0,229,255,0.4)",
                  borderRadius: "50%",
                  animation: "wave 2s ease-in-out infinite",
                }}
              />
              <div
                className="absolute -top-3 left-0 right-0 h-5"
                style={{
                  background: "rgba(100,210,255,0.25)",
                  borderRadius: "50%",
                  animation: "wave 2.5s ease-in-out infinite reverse",
                }}
              />
            </div>
            {/* Glass reflection */}
            <div
              className="absolute top-4 left-4 w-2 h-16 rounded-full pointer-events-none opacity-20"
              style={{ background: "rgba(255,255,255,0.5)" }}
            />
          </div>

          {/* Glass indicators */}
          <div className="flex gap-1.5">
            {Array.from({ length: goalGlasses }, (_, i) => i).map((i) => (
              <div
                key={i}
                className="w-5 h-5 rounded-full flex items-center justify-center transition-all duration-500"
                style={
                  i < glasses
                    ? {
                        background:
                          "linear-gradient(135deg, rgba(0,229,255,0.8), rgba(0,150,255,0.8))",
                        boxShadow: "0 0 6px rgba(0,229,255,0.5)",
                      }
                    : { background: "rgba(255,255,255,0.08)" }
                }
              >
                <Droplets
                  className="w-2.5 h-2.5"
                  style={{
                    color: i < glasses ? "white" : "rgba(255,255,255,0.15)",
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Goal progress bar */}
        <GlassCard padding="md" className="w-full" data-ocid="water-progress">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Target
                className="w-4 h-4"
                style={{ color: "oklch(0.68 0.21 188)" }}
              />
              <span className="text-sm font-semibold font-display text-foreground">
                Daily Goal
              </span>
            </div>
            <span
              className="text-sm font-bold font-display"
              style={{ color: "oklch(0.68 0.21 188)" }}
            >
              {glasses} / {goalGlasses} glasses
            </span>
          </div>
          <div
            className="w-full h-3 rounded-full overflow-hidden"
            style={{ background: "rgba(0,229,255,0.08)" }}
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${pct}%`,
                background:
                  "linear-gradient(90deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                boxShadow: "0 0 12px rgba(0,229,255,0.5)",
                transition: "width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-xs text-muted-foreground">
              {(log.totalMl / 1000).toFixed(2)}L consumed
            </span>
            <span className="text-xs text-muted-foreground">
              {(log.goalMl / 1000).toFixed(1)}L goal
            </span>
          </div>
        </GlassCard>

        {/* Quick add */}
        <GlassCard padding="md" className="w-full" data-ocid="water-quick-add">
          <p className="text-sm font-semibold font-display text-foreground mb-3">
            Quick Add
          </p>
          <div className="grid grid-cols-4 gap-2 mb-3">
            {WATER_QUICK_OPTIONS.map((ml) => (
              <button
                key={ml}
                type="button"
                onClick={() => handleAdd(ml)}
                className="py-3 rounded-2xl text-sm font-bold font-display transition-all active:scale-90 hover:scale-105"
                style={{
                  background: "rgba(0,229,255,0.08)",
                  border: "1px solid rgba(0,229,255,0.2)",
                  color: "oklch(0.68 0.21 188)",
                }}
                data-ocid={`add-water-${ml}`}
              >
                +{ml}ml
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="number"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder="Custom (ml)…"
              className="flex-1 px-4 py-2.5 rounded-2xl text-sm text-foreground font-body outline-none"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(0,229,255,0.15)",
              }}
              aria-label="Custom water amount in ml"
              data-ocid="water-custom-input"
            />
            <button
              type="button"
              onClick={() => {
                const ml = Number(customAmount);
                if (ml > 0) {
                  handleAdd(ml);
                  setCustomAmount("");
                }
              }}
              className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all active:scale-90"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                boxShadow: "0 0 16px oklch(0.62 0.22 270 / 0.3)",
              }}
              aria-label="Add custom water amount"
              data-ocid="add-custom-water"
            >
              <Plus className="w-5 h-5 text-white" />
            </button>
          </div>
        </GlassCard>

        {/* AI Tip */}
        <GlassCard padding="md" className="w-full" data-ocid="water-ai-tip">
          <div className="flex items-start gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 animate-pulse-glow"
              style={{ background: "rgba(0,229,255,0.12)" }}
            >
              <Lightbulb
                className="w-4 h-4"
                style={{ color: "oklch(0.68 0.21 188)" }}
              />
            </div>
            <div className="min-w-0">
              <p
                className="text-xs font-semibold font-display mb-1"
                style={{ color: "oklch(0.68 0.21 188)" }}
              >
                AI Hydration Tip
              </p>
              <p className="text-sm text-foreground/80 font-body leading-relaxed">
                {todayTip}
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Today's log */}
        {log.entries.length > 0 && (
          <GlassCard padding="md" className="w-full" data-ocid="water-log">
            <p className="text-sm font-semibold font-display text-foreground mb-3">
              Today's Log
            </p>
            <div className="flex flex-col gap-2 max-h-52 overflow-y-auto scrollbar-none">
              {[...log.entries].reverse().map((entry, i) => (
                <div
                  key={`log-${i}-${entry.time}`}
                  className="flex items-center justify-between py-1 border-b"
                  style={{ borderColor: "rgba(255,255,255,0.05)" }}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ background: "rgba(0,229,255,0.1)" }}
                    >
                      <Droplets
                        className="w-3 h-3"
                        style={{ color: "oklch(0.68 0.21 188)" }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground font-body">
                      {new Date(entry.time).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <span
                    className="text-sm font-bold font-display"
                    style={{ color: "oklch(0.68 0.21 188)" }}
                  >
                    +{entry.amountMl}ml
                  </span>
                </div>
              ))}
            </div>
            <div
              className="flex justify-between mt-3 pt-2"
              style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
            >
              <span className="text-xs text-muted-foreground">
                {log.entries.length} entries today
              </span>
              <span
                className="text-xs font-bold font-display"
                style={{ color: "oklch(0.68 0.21 188)" }}
              >
                Total: {log.totalMl}ml
              </span>
            </div>
          </GlassCard>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
