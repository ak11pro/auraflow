import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Camera,
  ChevronDown,
  ChevronUp,
  Clock,
  Droplets,
  ImageIcon,
  Sparkles,
  Sun,
  Trash2,
  Upload,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { BottomNav } from "../components/BottomNav";
import { GlassCard } from "../components/GlassCard";
import { skinApi } from "../lib/api";
import { ROUTES } from "../lib/constants";
import type { SkinReport } from "../types";

// ─── Static data ─────────────────────────────────────────────────────────────

const DEFAULT_MORNING: SkinReport["morningRoutine"] = [
  {
    time: "Step 1",
    step: "Cleanse with gentle foam face wash",
    duration: "60s",
  },
  {
    time: "Step 2",
    step: "Apply Vitamin C brightening serum",
    duration: "30s",
  },
  { time: "Step 3", step: "Hyaluronic acid moisturizer", duration: "30s" },
  {
    time: "Step 4",
    step: "SPF 30+ sunscreen — non-negotiable",
    duration: "30s",
  },
  { time: "Step 5", step: "Light eye cream (optional)", duration: "20s" },
];

const DEFAULT_NIGHT: SkinReport["nightRoutine"] = [
  { time: "Step 1", step: "Oil cleanse to remove sunscreen", duration: "90s" },
  { time: "Step 2", step: "Water-based second cleanse", duration: "60s" },
  {
    time: "Step 3",
    step: "Exfoliate 2–3× per week (AHA/BHA)",
    duration: "60s",
  },
  { time: "Step 4", step: "Retinol serum (start low 0.025%)", duration: "30s" },
  { time: "Step 5", step: "Rich repair moisturizer + seal", duration: "30s" },
];

const DIET_EAT = [
  "Berries",
  "Green tea",
  "Avocado",
  "Wild salmon",
  "Spinach",
  "Dark chocolate",
  "Pumpkin seeds",
];
const DIET_AVOID = [
  "Refined sugar",
  "Dairy (if acne)",
  "Processed oils",
  "Alcohol",
  "Fried fast food",
];

const SKIN_TIPS = [
  "Always remove makeup before sleeping — clogged pores overnight age skin 3× faster.",
  "Drink 2.5L+ water daily. Hydration is the cheapest glow serum.",
  "Silk pillowcase reduces friction, preventing morning puffiness.",
  "Patch test every new product on your jaw 24h before full face use.",
  "SPF is your #1 anti-aging investment — even on cloudy days.",
];

// ─── Score colour helper ──────────────────────────────────────────────────────

function scoreColor(value: number, max: number, inverted = false): string {
  const pct = value / max;
  if (inverted) {
    if (pct > 0.66) return "#ef4444"; // bad = red
    if (pct > 0.33) return "#f59e0b"; // medium = amber
    return "#22c55e"; // good = green
  }
  if (pct >= 0.66) return "#22c55e";
  if (pct >= 0.33) return "#f59e0b";
  return "#ef4444";
}

// ─── Subcomponents ────────────────────────────────────────────────────────────

function ScoreBar({
  label,
  value,
  max,
  inverted = false,
  icon,
}: {
  label: string;
  value: number;
  max: number;
  inverted?: boolean;
  icon: React.ReactNode;
}) {
  const pct = Math.round((value / max) * 100);
  const color = scoreColor(value, max, inverted);
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-card p-4"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <span className="text-sm font-semibold font-display text-foreground">
            {label}
          </span>
        </div>
        <span className="text-sm font-bold font-display" style={{ color }}>
          {value}/{max}
        </span>
      </div>
      <div
        className="h-2 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.08)" }}
      >
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          style={{ background: color, boxShadow: `0 0 8px ${color}80` }}
        />
      </div>
    </motion.div>
  );
}

function RoutineSteps({
  steps,
}: { steps: { time: string; step: string; duration?: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      {steps.map((s, i) => (
        <motion.div
          key={`${s.time}-${i}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06 }}
          className="flex items-start gap-3"
        >
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold font-display"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
              color: "white",
              boxShadow: "0 0 8px oklch(0.62 0.22 270 / 0.4)",
            }}
          >
            {i + 1}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-foreground/90 font-body">{s.step}</p>
            {s.duration && (
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                <Clock className="w-3 h-3" /> {s.duration}
              </p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function FoodChips({
  items,
  variant,
}: { items: string[]; variant: "eat" | "avoid" }) {
  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {items.map((food) => (
        <span
          key={food}
          className="px-3 py-1 rounded-full text-xs font-semibold font-body"
          style={
            variant === "eat"
              ? {
                  background: "rgba(34,197,94,0.15)",
                  border: "1px solid rgba(34,197,94,0.3)",
                  color: "#4ade80",
                }
              : {
                  background: "rgba(239,68,68,0.12)",
                  border: "1px solid rgba(239,68,68,0.25)",
                  color: "#f87171",
                }
          }
        >
          {variant === "eat" ? "✓ " : "✗ "}
          {food}
        </span>
      ))}
    </div>
  );
}

// ─── Scanning overlay ─────────────────────────────────────────────────────────

function ScanOverlay({ onDone }: { onDone: () => void }) {
  return (
    <motion.div
      className="absolute inset-0 rounded-2xl overflow-hidden flex flex-col items-center justify-center z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ background: "rgba(11,15,26,0.85)", backdropFilter: "blur(4px)" }}
      onAnimationComplete={() => setTimeout(onDone, 3200)}
    >
      {/* Grid scan line */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl">
        <motion.div
          className="absolute left-0 right-0 h-0.5"
          style={{
            background:
              "linear-gradient(90deg, transparent, #00E5FF, transparent)",
          }}
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 2.4, repeat: 2, ease: "linear" }}
        />
        {/* Grid lines */}
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={`h-${i}`}
            className="absolute left-0 right-0 h-px"
            style={{
              top: `${(i / 7) * 100}%`,
              background: "rgba(0,229,255,0.08)",
            }}
          />
        ))}
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={`v-${i}`}
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: `${(i / 7) * 100}%`,
              background: "rgba(0,229,255,0.08)",
            }}
          />
        ))}
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center gap-3"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
      >
        <Sparkles className="w-8 h-8 text-accent" />
        <p
          className="text-sm font-semibold font-display"
          style={{ color: "#00E5FF" }}
        >
          Aura is analyzing your skin…
        </p>
        <div className="flex gap-1.5">
          {[0, 0.2, 0.4].map((d) => (
            <motion.div
              key={`dot-scan-${d}`}
              className="w-2 h-2 rounded-full"
              style={{ background: "#7C4DFF" }}
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{
                duration: 0.8,
                repeat: Number.POSITIVE_INFINITY,
                delay: d,
              }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── History card ─────────────────────────────────────────────────────────────

function HistoryCard({
  report,
  onDelete,
}: { report: SkinReport; onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  const date = new Date(report.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="glass-card overflow-hidden">
      <button
        type="button"
        className="flex items-center gap-3 p-4 w-full text-left"
        onClick={() => setOpen((o) => !o)}
      >
        {report.imageUrl ? (
          <img
            src={report.imageUrl}
            alt="skin scan"
            className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
          />
        ) : (
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(124,77,255,0.15)" }}
          >
            <ImageIcon className="w-6 h-6 text-primary" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold font-display text-foreground">
            Skin Scan
          </p>
          <p className="text-xs text-muted-foreground">{date}</p>
          <div className="flex gap-3 mt-1">
            <span
              className="text-xs"
              style={{ color: scoreColor(report.acneLevel, 5, true) }}
            >
              Acne {report.acneLevel}/5
            </span>
            <span
              className="text-xs"
              style={{ color: scoreColor(report.smoothnessScore, 100) }}
            >
              Smooth {report.smoothnessScore}%
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="w-7 h-7 rounded-full flex items-center justify-center"
            style={{ background: "rgba(239,68,68,0.12)" }}
            aria-label="Delete report"
          >
            <Trash2 className="w-3.5 h-3.5 text-red-400" />
          </button>
          {open ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          )}
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 flex flex-col gap-2 border-t border-border/20 pt-3">
              <p className="text-xs text-muted-foreground">
                Tips from this scan:
              </p>
              {report.tips.slice(0, 3).map((tip) => (
                <p
                  key={tip.slice(0, 20)}
                  className="text-xs text-foreground/80 font-body"
                >
                  • {tip}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function SkinPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const principalId = identity?.getPrincipal().toString() ?? "guest";

  const [image, setImage] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [report, setReport] = useState<SkinReport | null>(() =>
    skinApi.getLatest(principalId),
  );
  const [history, setHistory] = useState<SkinReport[]>(() =>
    skinApi.getReports(principalId),
  );
  const [routineTab, setRoutineTab] = useState<"morning" | "night">("morning");
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setImage(dataUrl);
    };
    reader.readAsDataURL(file);
  }, []);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const runAnalysis = () => {
    if (!image) return;
    setScanning(true);
  };

  const finishScan = () => {
    setScanning(false);
    // Simulated AI result
    const newReport: SkinReport = {
      id: `skin_${Date.now()}`,
      createdAt: new Date().toISOString(),
      imageUrl: image ?? undefined,
      acneLevel: Math.floor(Math.random() * 3) as 0 | 1 | 2,
      oilinessLevel: Math.floor(Math.random() * 4) as 0 | 1 | 2 | 3,
      smoothnessScore: Math.floor(60 + Math.random() * 35),
      darkSpotsDetected: Math.random() > 0.5,
      morningRoutine: DEFAULT_MORNING,
      nightRoutine: DEFAULT_NIGHT,
      dietPlan: { eat: DIET_EAT, avoid: DIET_AVOID },
      tips: SKIN_TIPS,
    };
    skinApi.saveReport(principalId, newReport);
    setReport(newReport);
    setHistory(skinApi.getReports(principalId));
  };

  const deleteReport = (id: string) => {
    const updated = history.filter((r) => r.id !== id);
    localStorage.setItem(
      `auraflow_${principalId}_skin_reports`,
      JSON.stringify(updated),
    );
    setHistory(updated);
    if (report?.id === id) setReport(updated[0] ?? null);
  };

  const currentMorning = report?.morningRoutine ?? DEFAULT_MORNING;
  const currentNight = report?.nightRoutine ?? DEFAULT_NIGHT;
  const currentDiet = report?.dietPlan ?? { eat: DIET_EAT, avoid: DIET_AVOID };
  const currentTips = report?.tips ?? SKIN_TIPS;

  return (
    <div
      className="min-h-dvh pb-28"
      style={{
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)",
      }}
      data-ocid="skin-page"
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 px-4 pt-6 pb-4 sticky top-0 z-20"
        style={{
          background: "rgba(11,15,26,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(124,77,255,0.12)",
        }}
      >
        <button
          type="button"
          onClick={() => navigate({ to: ROUTES.HEALTH })}
          className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground"
          style={{ background: "rgba(255,255,255,0.06)" }}
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-lg font-bold font-display text-foreground leading-none">
            Skin AI ✨
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            AI-powered skincare analysis
          </p>
        </div>
      </div>

      <div className="px-4 flex flex-col gap-5 pt-4">
        {/* Upload section */}
        <GlassCard padding="lg" data-ocid="skin-upload">
          <div className="flex flex-col items-center gap-4">
            {/* Image preview */}
            <div
              className="relative w-full max-w-xs aspect-square rounded-2xl overflow-hidden flex items-center justify-center"
              style={{
                background: "rgba(124,77,255,0.08)",
                border: "2px dashed rgba(124,77,255,0.25)",
              }}
            >
              {image ? (
                <img
                  src={image}
                  alt="skin preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-center px-4">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center animate-breathing"
                    style={{
                      background: "rgba(124,77,255,0.15)",
                      border: "1px solid rgba(124,77,255,0.3)",
                    }}
                  >
                    <Camera className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-sm font-semibold font-display text-foreground">
                    Upload Skin Photo
                  </p>
                  <p className="text-xs text-muted-foreground">
                    AI creates your personalized routine
                  </p>
                </div>
              )}
              <AnimatePresence>
                {scanning && <ScanOverlay onDone={finishScan} />}
              </AnimatePresence>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 w-full">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex-1 flex items-center justify-center gap-2 h-11 rounded-2xl text-sm font-semibold font-display transition-smooth"
                style={{
                  background: "rgba(124,77,255,0.15)",
                  border: "1px solid rgba(124,77,255,0.3)",
                  color: "#a78bfa",
                }}
                data-ocid="skin-gallery-btn"
              >
                <Upload className="w-4 h-4" /> Gallery
              </button>
              <button
                type="button"
                onClick={image ? runAnalysis : () => fileRef.current?.click()}
                disabled={scanning}
                className="flex-1 flex items-center justify-center gap-2 h-11 rounded-2xl text-sm font-semibold font-display text-white btn-primary disabled:opacity-50"
                data-ocid="skin-analyze-btn"
              >
                <Sparkles className="w-4 h-4" />
                {image ? "Analyze" : "Take Photo"}
              </button>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              capture="user"
              className="hidden"
              onChange={onFileChange}
            />
          </div>
        </GlassCard>

        {/* Analysis results */}
        {report && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-3"
          >
            <p className="text-sm font-bold font-display text-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" /> Analysis Results
            </p>
            <ScoreBar
              label="Acne Level"
              value={report.acneLevel}
              max={5}
              inverted
              icon="🔴"
            />
            <ScoreBar
              label="Oiliness Level"
              value={report.oilinessLevel}
              max={5}
              inverted
              icon="💧"
            />
            <ScoreBar
              label="Smoothness Score"
              value={report.smoothnessScore}
              max={100}
              icon="✨"
            />
            <GlassCard padding="md">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold font-display text-foreground">
                  Dark Spots
                </span>
                <span
                  className="text-xs font-bold px-3 py-1 rounded-full"
                  style={
                    report.darkSpotsDetected
                      ? {
                          background: "rgba(239,68,68,0.15)",
                          color: "#f87171",
                          border: "1px solid rgba(239,68,68,0.3)",
                        }
                      : {
                          background: "rgba(34,197,94,0.15)",
                          color: "#4ade80",
                          border: "1px solid rgba(34,197,94,0.3)",
                        }
                  }
                >
                  {report.darkSpotsDetected ? "Detected" : "None detected"}
                </span>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Routine tabs */}
        <div className="flex flex-col gap-3">
          <p className="text-sm font-bold font-display text-foreground flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" /> Skincare Routine
          </p>
          <div
            className="flex rounded-2xl p-1 gap-1"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(124,77,255,0.15)",
            }}
          >
            {(["morning", "night"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setRoutineTab(tab)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold font-display transition-smooth",
                  routineTab === tab ? "text-white" : "text-muted-foreground",
                )}
                style={
                  routineTab === tab
                    ? {
                        background:
                          "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                        boxShadow: "0 0 16px oklch(0.62 0.22 270 / 0.3)",
                      }
                    : {}
                }
                data-ocid={`skin-tab-${tab}`}
              >
                {tab === "morning" ? (
                  <Sun className="w-3.5 h-3.5" />
                ) : (
                  <span>🌙</span>
                )}
                {tab === "morning" ? "Morning" : "Night"}
              </button>
            ))}
          </div>

          <GlassCard padding="md">
            <AnimatePresence mode="wait">
              <motion.div
                key={routineTab}
                initial={{ opacity: 0, x: routineTab === "morning" ? -12 : 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <RoutineSteps
                  steps={
                    routineTab === "morning" ? currentMorning : currentNight
                  }
                />
              </motion.div>
            </AnimatePresence>
          </GlassCard>
        </div>

        {/* Diet plan */}
        <GlassCard padding="md" data-ocid="skin-diet">
          <p className="text-sm font-bold font-display text-foreground mb-3 flex items-center gap-2">
            <Droplets className="w-4 h-4 text-accent" /> Skin Diet Plan
          </p>
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-xs font-semibold text-green-400 mb-1">
                ✅ Eat More
              </p>
              <FoodChips items={currentDiet.eat} variant="eat" />
            </div>
            <div>
              <p className="text-xs font-semibold text-red-400 mb-1">
                ❌ Avoid
              </p>
              <FoodChips items={currentDiet.avoid} variant="avoid" />
            </div>
          </div>
        </GlassCard>

        {/* Skin tips */}
        <GlassCard padding="md" data-ocid="skin-tips">
          <p className="text-sm font-bold font-display text-foreground mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" /> Aura Skin Tips
          </p>
          <div className="flex flex-col gap-2">
            {currentTips.map((tip) => (
              <div key={tip.slice(0, 20)} className="flex items-start gap-2">
                <span className="text-accent text-xs mt-0.5 flex-shrink-0">
                  💡
                </span>
                <p className="text-xs text-foreground/80 font-body">{tip}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* History */}
        {history.length > 0 && (
          <div className="flex flex-col gap-3" data-ocid="skin-history">
            <p className="text-sm font-bold font-display text-foreground flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" /> Scan History
            </p>
            {history.map((r) => (
              <HistoryCard
                key={r.id}
                report={r}
                onDelete={() => deleteReport(r.id)}
              />
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
