import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  Crown,
  Lock,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { BottomNav } from "../components/BottomNav";
import { GlassCard } from "../components/GlassCard";
import { useGetProfile } from "../hooks/useProfile";
import { useTotalXp } from "../hooks/useXP";
import {
  PREMIUM_PRICE_MONTHLY,
  ROUTES,
  TRIAL_DURATION_DAYS,
  XP_PREMIUM_UNLOCK_COST,
} from "../lib/constants";

const PREMIUM_FEATURES = [
  {
    emoji: "🤖",
    label: "Unlimited AI Suggestions",
    desc: "Personalized skin, hair & fitness AI",
    locked: false,
  },
  {
    emoji: "📊",
    label: "Advanced Analytics",
    desc: "Deep health insights & progress charts",
    locked: false,
  },
  {
    emoji: "🧘",
    label: "Premium Meditation Library",
    desc: "100+ guided sessions with voice AI",
    locked: true,
  },
  {
    emoji: "💪",
    label: "Advanced Fitness Plans",
    desc: "AI-tailored workouts for your goals",
    locked: false,
  },
  {
    emoji: "🎮",
    label: "All Mini Games Unlocked",
    desc: "Eye, ear, breathing & grip training",
    locked: false,
  },
  {
    emoji: "🏆",
    label: "Priority Leaderboard",
    desc: "Special badges & exclusive profile frames",
    locked: true,
  },
  {
    emoji: "📸",
    label: "Photo AI Analysis",
    desc: "Unlimited skin & hair photo scans",
    locked: false,
  },
  {
    emoji: "🔔",
    label: "Priority Support",
    desc: "Fast responses, dedicated wellness advisor",
    locked: true,
  },
];

function getTrialInfo(trialStartDate?: string): {
  daysRemaining: number;
  isExpired: boolean;
  isActive: boolean;
} {
  if (!trialStartDate)
    return {
      daysRemaining: TRIAL_DURATION_DAYS,
      isExpired: false,
      isActive: false,
    };
  const start = new Date(trialStartDate).getTime();
  const elapsed = Math.floor((Date.now() - start) / (1000 * 60 * 60 * 24));
  const remaining = Math.max(0, TRIAL_DURATION_DAYS - elapsed);
  return {
    daysRemaining: remaining,
    isExpired: remaining === 0,
    isActive: remaining > 0,
  };
}

export default function PremiumPage() {
  const navigate = useNavigate();
  const totalXp = useTotalXp();
  const { data: profile } = useGetProfile();
  const canUnlockWithXp = totalXp >= XP_PREMIUM_UNLOCK_COST;
  const { daysRemaining, isExpired, isActive } = getTrialInfo(
    profile?.trialStartDate,
  );
  const [unlocking, setUnlocking] = useState(false);

  function handleSubscribe() {
    toast.success("Trial activated! Enjoy 30 days free ✨");
  }

  function handleXpUnlock() {
    if (!canUnlockWithXp) {
      toast.error(`Need ${XP_PREMIUM_UNLOCK_COST - totalXp} more XP to unlock`);
      return;
    }
    setUnlocking(true);
    setTimeout(() => {
      setUnlocking(false);
      toast.success("Premium unlocked with XP for 1 week! 🎉");
    }, 1500);
  }

  const isPremium = profile?.isPremium;

  return (
    <div
      className="min-h-dvh pb-24"
      style={{
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)",
      }}
      data-ocid="premium-page"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-safe pt-6 pb-4">
        <button
          type="button"
          onClick={() => navigate({ to: ROUTES.PROFILE })}
          className="w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90"
          style={{ background: "rgba(255,255,255,0.06)" }}
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4 text-muted-foreground" />
        </button>
        <h1 className="text-xl font-bold font-display text-foreground flex items-center gap-2">
          Premium
          <Crown
            className="w-5 h-5 animate-streak-pulse"
            style={{ color: "oklch(0.72 0.16 60)" }}
          />
        </h1>
      </div>

      <div className="px-4 flex flex-col gap-4">
        {/* Hero banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl p-6"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.3) 0%, oklch(0.68 0.21 188 / 0.2) 100%)",
            border: "1px solid oklch(0.62 0.22 270 / 0.4)",
            boxShadow: "0 0 40px oklch(0.62 0.22 270 / 0.2)",
          }}
          data-ocid="premium-hero"
        >
          {/* Glow orbs */}
          <div
            className="absolute -top-10 -right-10 w-36 h-36 rounded-full animate-pulse-glow pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(0,229,255,0.2) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute -bottom-10 -left-10 w-28 h-28 rounded-full animate-breathing pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(124,77,255,0.2) 0%, transparent 70%)",
            }}
          />
          <div className="relative z-10 text-center">
            {isPremium ? (
              <>
                <span
                  className="text-5xl animate-streak-pulse"
                  style={{ display: "inline-block" }}
                >
                  👑
                </span>
                <h2 className="text-2xl font-bold font-display text-foreground mt-2 mb-1">
                  You're Premium!
                </h2>
                <p className="text-sm text-muted-foreground font-body">
                  Full AI access is unlocked. Keep transforming.
                </p>
              </>
            ) : (
              <>
                <span
                  className="text-4xl mb-3 animate-streak-pulse"
                  style={{ display: "inline-block" }}
                >
                  💎
                </span>
                <h2 className="text-2xl font-bold font-display text-foreground mb-1">
                  Unlock Your Full Potential ✨
                </h2>
                <p className="text-sm text-muted-foreground font-body">
                  Transform your health with AI-powered guidance
                </p>
                {isActive && (
                  <div
                    className="mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium"
                    style={{
                      background: "rgba(0,229,255,0.1)",
                      color: "oklch(0.68 0.21 188)",
                      border: "1px solid rgba(0,229,255,0.25)",
                    }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {daysRemaining} days of free trial remaining
                  </div>
                )}
                {isExpired && (
                  <div
                    className="mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium"
                    style={{
                      background: "rgba(255,80,80,0.1)",
                      color: "rgba(255,120,120,1)",
                      border: "1px solid rgba(255,80,80,0.2)",
                    }}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    Trial expired — upgrade to continue
                  </div>
                )}
              </>
            )}
          </div>
        </motion.div>

        {/* Pricing card */}
        {!isPremium && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard padding="lg" data-ocid="premium-pricing">
              <div className="flex flex-col gap-4">
                {/* Price display */}
                <div className="text-center">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold font-display text-foreground">
                      ₹{PREMIUM_PRICE_MONTHLY}
                    </span>
                    <span className="text-lg text-muted-foreground">
                      /month
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 font-body">
                    30-day free trial • Cancel anytime
                  </p>
                </div>

                {/* Subscribe CTA */}
                <motion.button
                  type="button"
                  onClick={handleSubscribe}
                  className="btn-primary w-full flex items-center justify-center gap-2 animate-pulse-glow"
                  whileTap={{ scale: 0.96 }}
                  data-ocid="premium-subscribe-btn"
                >
                  <Star className="w-4 h-4" />
                  Start Free Trial ✨
                </motion.button>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-border/40" />
                  <span className="text-xs text-muted-foreground font-body">
                    or unlock with XP
                  </span>
                  <div className="flex-1 h-px bg-border/40" />
                </div>

                {/* XP unlock */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs font-body">
                    <span className="text-muted-foreground">
                      Your XP:{" "}
                      <span className="text-foreground font-semibold">
                        {totalXp}
                      </span>
                    </span>
                    <span className="text-muted-foreground">
                      Required:{" "}
                      <span
                        style={{ color: "oklch(0.62 0.22 270)" }}
                        className="font-semibold"
                      >
                        {XP_PREMIUM_UNLOCK_COST}
                      </span>
                    </span>
                  </div>
                  {/* XP progress bar */}
                  <div
                    className="w-full h-2 rounded-full overflow-hidden"
                    style={{ background: "rgba(255,255,255,0.08)" }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.min(100, (totalXp / XP_PREMIUM_UNLOCK_COST) * 100)}%`,
                      }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full rounded-full"
                      style={{
                        background: canUnlockWithXp
                          ? "linear-gradient(90deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))"
                          : "oklch(0.62 0.22 270 / 0.5)",
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    disabled={!canUnlockWithXp || unlocking}
                    onClick={handleXpUnlock}
                    className="w-full py-3 rounded-2xl flex items-center justify-center gap-2 transition-all disabled:opacity-40 active:scale-95"
                    style={{
                      background: canUnlockWithXp
                        ? "rgba(0,229,255,0.1)"
                        : "rgba(255,255,255,0.04)",
                      border: `1px solid ${canUnlockWithXp ? "rgba(0,229,255,0.3)" : "rgba(255,255,255,0.1)"}`,
                      color: canUnlockWithXp
                        ? "oklch(0.68 0.21 188)"
                        : "rgba(255,255,255,0.4)",
                    }}
                    data-ocid="premium-xp-btn"
                  >
                    <Zap className="w-4 h-4" />
                    <span className="text-sm font-medium font-display">
                      {unlocking
                        ? "Unlocking…"
                        : `Unlock with ${XP_PREMIUM_UNLOCK_COST} XP (1 week)`}
                    </span>
                  </button>
                  {!canUnlockWithXp && (
                    <p className="text-[10px] text-center text-muted-foreground font-body">
                      Earn {XP_PREMIUM_UNLOCK_COST - totalXp} more XP by
                      completing daily tasks
                    </p>
                  )}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Features grid */}
        <h2 className="text-sm font-semibold font-display text-muted-foreground uppercase tracking-wider mt-1">
          Everything Included
        </h2>
        <div className="flex flex-col gap-2">
          {PREMIUM_FEATURES.map(({ emoji, label, desc, locked }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.05 }}
            >
              <GlassCard
                padding="sm"
                data-ocid={`premium-feature-${label.toLowerCase().replace(/\s/g, "-")}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="text-xl animate-pulse-glow flex-shrink-0"
                    style={{ display: "inline-block" }}
                  >
                    {emoji}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold font-display text-foreground">
                      {label}
                    </p>
                    <p className="text-xs text-muted-foreground font-body">
                      {desc}
                    </p>
                  </div>
                  {locked && !isPremium ? (
                    <Lock className="w-3.5 h-3.5 text-muted-foreground/50 flex-shrink-0" />
                  ) : (
                    <Check
                      className="w-4 h-4 flex-shrink-0"
                      style={{ color: "oklch(0.68 0.21 150)" }}
                    />
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Trust footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex items-center justify-center gap-4 py-2"
        >
          {["🔒 Secure", "🔄 Cancel anytime", "💯 No hidden fees"].map((t) => (
            <span
              key={t}
              className="text-[10px] text-muted-foreground font-body"
            >
              {t}
            </span>
          ))}
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
