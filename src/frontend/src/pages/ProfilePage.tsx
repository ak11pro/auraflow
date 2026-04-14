import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Camera,
  Edit3,
  HelpCircle,
  Lock,
  LogOut,
  Settings,
  Share2,
  Shield,
  Trophy,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { BottomNav } from "../components/BottomNav";
import { GlassCard } from "../components/GlassCard";
import { StreakBadge } from "../components/StreakBadge";
import { XPBar } from "../components/XPBar";
import { useAuth } from "../hooks/useAuth";
import { useGetProfile, useUpdateProfile } from "../hooks/useProfile";
import { useStreak, useTotalXp } from "../hooks/useXP";
import { ROUTES, TRIAL_DURATION_DAYS, getLevel } from "../lib/constants";
import type { FitnessGoal } from "../types";

const ACHIEVEMENTS = [
  { id: "7_day_streak", label: "7 Day Streak", emoji: "🔥" },
  { id: "glow_up", label: "Glow Up Started", emoji: "✨" },
  { id: "fitness_beast", label: "Fitness Beast", emoji: "💪" },
  { id: "hydration_hero", label: "Hydration Hero", emoji: "💧" },
  { id: "zen_master", label: "Zen Master", emoji: "🧘" },
  { id: "skin_glow", label: "Skin Glow Up", emoji: "🌟" },
];

const GOAL_LABELS: Record<FitnessGoal, string> = {
  fat_loss: "Fat Loss",
  muscle_gain: "Muscle Gain",
  six_pack: "Six Pack",
  chest_focus: "Chest Focus",
  endurance: "Endurance",
  flexibility: "Flexibility",
  general: "General Fitness",
};

function getTrialInfo(trialStartDate?: string): {
  daysRemaining: number;
  isExpired: boolean;
} {
  if (!trialStartDate)
    return { daysRemaining: TRIAL_DURATION_DAYS, isExpired: false };
  const start = new Date(trialStartDate).getTime();
  const elapsed = Math.floor((Date.now() - start) / (1000 * 60 * 60 * 24));
  const remaining = Math.max(0, TRIAL_DURATION_DAYS - elapsed);
  return { daysRemaining: remaining, isExpired: remaining === 0 };
}

interface EditModalProps {
  displayName: string;
  height?: number;
  weight?: number;
  goal?: FitnessGoal;
  onSave: (v: {
    displayName: string;
    heightCm?: number;
    weightKg?: number;
    goalType?: FitnessGoal;
  }) => void;
  onClose: () => void;
}

function EditModal({
  displayName,
  height,
  weight,
  goal,
  onSave,
  onClose,
}: EditModalProps) {
  const [name, setName] = useState(displayName);
  const [h, setH] = useState(height?.toString() ?? "");
  const [w, setW] = useState(weight?.toString() ?? "");
  const [g, setG] = useState<FitnessGoal>(goal ?? "general");

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      style={{ background: "rgba(0,0,0,0.65)" }}
      onClick={onClose}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ type: "spring", damping: 28 }}
        className="w-full max-w-lg rounded-t-3xl p-6 flex flex-col gap-4"
        style={{
          background: "oklch(0.13 0.01 264)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-bold font-display text-foreground">
          Edit Profile
        </h3>
        <div className="flex flex-col gap-3">
          <div>
            <label
              htmlFor="profile-edit-name"
              className="text-xs text-muted-foreground font-body mb-1 block"
            >
              Display Name
            </label>
            <input
              id="profile-edit-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-11 rounded-2xl px-4 text-sm font-body text-foreground outline-none"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
              data-ocid="edit-name-input"
            />
          </div>
          <div className="flex gap-3">
            <div className="flex-1">
              <label
                htmlFor="profile-edit-height"
                className="text-xs text-muted-foreground font-body mb-1 block"
              >
                Height (cm)
              </label>
              <input
                id="profile-edit-height"
                value={h}
                onChange={(e) => setH(e.target.value)}
                type="number"
                className="w-full h-11 rounded-2xl px-4 text-sm font-body text-foreground outline-none"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
                data-ocid="edit-height-input"
              />
            </div>
            <div className="flex-1">
              <label
                htmlFor="profile-edit-weight"
                className="text-xs text-muted-foreground font-body mb-1 block"
              >
                Weight (kg)
              </label>
              <input
                id="profile-edit-weight"
                value={w}
                onChange={(e) => setW(e.target.value)}
                type="number"
                className="w-full h-11 rounded-2xl px-4 text-sm font-body text-foreground outline-none"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
                data-ocid="edit-weight-input"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="profile-edit-goal"
              className="text-xs text-muted-foreground font-body mb-1 block"
            >
              Fitness Goal
            </label>
            <select
              id="profile-edit-goal"
              value={g}
              onChange={(e) => setG(e.target.value as FitnessGoal)}
              className="w-full h-11 rounded-2xl px-4 text-sm font-body text-foreground outline-none"
              style={{
                background: "oklch(0.13 0.01 264)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
              data-ocid="edit-goal-select"
            >
              {(Object.keys(GOAL_LABELS) as FitnessGoal[]).map((k) => (
                <option key={k} value={k}>
                  {GOAL_LABELS[k]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-12 rounded-2xl text-sm font-display font-medium text-muted-foreground transition-all active:scale-95"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() =>
              onSave({
                displayName: name.trim() || displayName,
                heightCm: h ? Number(h) : undefined,
                weightKg: w ? Number(w) : undefined,
                goalType: g,
              })
            }
            className="flex-1 h-12 btn-primary text-sm"
            data-ocid="edit-save-btn"
          >
            Save Changes
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { data: profile } = useGetProfile();
  const { mutate: updateProfile } = useUpdateProfile();
  const totalXp = useTotalXp();
  const streak = useStreak();
  const level = getLevel(totalXp);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showEdit, setShowEdit] = useState(false);

  const displayName = profile?.displayName ?? "Aura User";
  const { daysRemaining, isExpired } = getTrialInfo(profile?.trialStartDate);

  const achievements = ACHIEVEMENTS.map((a) => ({
    ...a,
    unlocked:
      a.id === "7_day_streak"
        ? streak >= 7
        : a.id === "glow_up"
          ? totalXp >= 50
          : a.id === "fitness_beast"
            ? totalXp >= 100
            : a.id === "hydration_hero"
              ? streak >= 3
              : a.id === "zen_master"
                ? totalXp >= 75
                : totalXp >= 150,
  }));

  function handleShare() {
    const text = `My AuraFlow Today — Level ${level} · ${totalXp} XP · ${streak} day streak. Transform yourself daily.`;
    if (navigator.share) {
      navigator.share({ title: "My Aura Today 🌊", text }).catch(() => null);
    } else {
      navigator.clipboard
        .writeText(text)
        .then(() => toast.success("Aura card copied to clipboard 🌊"));
    }
  }

  const settingsItems = [
    { Icon: Shield, label: "Privacy" },
    { Icon: HelpCircle, label: "Help" },
    { Icon: Settings, label: "Settings" },
  ] as const;

  return (
    <div
      className="min-h-dvh pb-24"
      style={{
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)",
      }}
      data-ocid="profile-page"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-safe pt-6 pb-4">
        <button
          type="button"
          onClick={() => navigate({ to: ROUTES.HOME })}
          className="w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90"
          style={{ background: "rgba(255,255,255,0.06)" }}
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4 text-muted-foreground" />
        </button>
        <h1 className="text-xl font-bold font-display text-foreground">
          Profile
        </h1>
        <button
          type="button"
          onClick={() => setShowEdit(true)}
          className="w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90"
          style={{ background: "rgba(255,255,255,0.06)" }}
          aria-label="Edit profile"
          data-ocid="profile-edit-btn"
        >
          <Edit3 className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      <div className="px-4 flex flex-col gap-4">
        {/* Avatar hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-3 py-2"
        >
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="relative w-20 h-20 rounded-full flex items-center justify-center overflow-hidden transition-all active:scale-95"
            style={{
              border: "2px solid oklch(0.62 0.22 270 / 0.5)",
              background: "rgba(124,77,255,0.15)",
              boxShadow: "0 0 24px oklch(0.62 0.22 270 / 0.3)",
            }}
            aria-label="Change profile picture"
            data-ocid="profile-avatar"
          >
            {profile?.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={`${displayName} avatar`}
                className="w-full h-full object-cover"
              />
            ) : (
              <span
                className="text-3xl font-bold font-display animate-breathing"
                style={{ display: "inline-block" }}
              >
                {displayName.charAt(0).toUpperCase()}
              </span>
            )}
            <div
              className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
              }}
            >
              <Camera className="w-3 h-3 text-white" />
            </div>
          </button>

          <label htmlFor="profile-photo-upload" className="sr-only">
            Upload profile picture
          </label>
          <input
            id="profile-photo-upload"
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            data-ocid="profile-upload"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = (ev) => {
                const avatarUrl = ev.target?.result as string;
                updateProfile({ avatarUrl });
                toast.success("Profile picture updated ✨");
              };
              reader.readAsDataURL(file);
            }}
          />

          <div className="text-center">
            <h2 className="text-xl font-bold font-display text-foreground">
              {displayName}
            </h2>
            {profile?.username && (
              <p className="text-sm text-muted-foreground font-body">
                @{profile.username}
              </p>
            )}
            {profile?.goalType && (
              <span
                className="inline-block mt-1 text-xs px-3 py-0.5 rounded-full font-body"
                style={{
                  background: "rgba(0,229,255,0.1)",
                  color: "oklch(0.68 0.21 188)",
                  border: "1px solid rgba(0,229,255,0.2)",
                }}
              >
                {GOAL_LABELS[profile.goalType]}
              </span>
            )}
          </div>

          {/* Stats row */}
          <div
            className="flex gap-1 rounded-2xl px-4 py-3 w-full justify-around"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {[
              {
                value: `Lv ${level}`,
                label: "Level",
                color: "oklch(0.62 0.22 270)",
              },
              {
                value: String(totalXp),
                label: "Total XP",
                color: "oklch(0.62 0.22 270)",
              },
              {
                value: `${streak}d`,
                label: "Streak",
                color: "oklch(0.65 0.19 45)",
              },
            ].map(({ value, label, color }) => (
              <div key={label} className="flex flex-col items-center gap-0.5">
                <p className="text-lg font-bold font-display" style={{ color }}>
                  {value}
                </p>
                <p className="text-[10px] text-muted-foreground font-body">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* XP Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard padding="md">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold font-display text-foreground">
                Level Progress
              </p>
              <StreakBadge streak={streak} size="sm" />
            </div>
            <XPBar totalXp={totalXp} />
          </GlassCard>
        </motion.div>

        {/* Trial / Premium status */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <button
            type="button"
            onClick={() => navigate({ to: ROUTES.PREMIUM })}
            className="w-full rounded-2xl p-4 flex items-center gap-3 transition-all active:scale-95"
            style={{
              background: profile?.isPremium
                ? "linear-gradient(135deg, oklch(0.68 0.21 188 / 0.18), oklch(0.62 0.22 270 / 0.18))"
                : isExpired
                  ? "rgba(255,80,80,0.08)"
                  : "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.18), oklch(0.68 0.21 188 / 0.18))",
              border: profile?.isPremium
                ? "1px solid oklch(0.68 0.21 188 / 0.35)"
                : isExpired
                  ? "1px solid rgba(255,80,80,0.25)"
                  : "1px solid oklch(0.62 0.22 270 / 0.3)",
            }}
            data-ocid="profile-premium-cta"
          >
            <span
              className="text-2xl animate-streak-pulse"
              style={{ display: "inline-block" }}
            >
              {profile?.isPremium ? "👑" : isExpired ? "🔒" : "💎"}
            </span>
            <div className="min-w-0 text-left">
              <p className="text-sm font-semibold font-display text-foreground">
                {profile?.isPremium
                  ? "Premium Active"
                  : isExpired
                    ? "Trial Expired"
                    : "Free Trial"}
              </p>
              <p className="text-xs text-muted-foreground">
                {profile?.isPremium
                  ? "Full AI access unlocked"
                  : isExpired
                    ? "Upgrade to continue → ₹99/mo or 150 XP/wk"
                    : `${daysRemaining} days remaining · ₹99/mo after`}
              </p>
            </div>
            <span className="text-muted-foreground ml-auto text-lg">›</span>
          </button>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard padding="md" data-ocid="achievements">
            <div className="flex items-center gap-2 mb-3">
              <Trophy className="w-4 h-4 text-primary animate-pulse-glow" />
              <p className="text-sm font-semibold font-display text-foreground">
                Achievements
              </p>
              <span className="ml-auto text-xs text-muted-foreground font-body">
                {achievements.filter((a) => a.unlocked).length}/
                {achievements.length}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {achievements.map(({ id, label, emoji, unlocked }) => (
                <div
                  key={id}
                  className={cn(
                    "flex flex-col items-center gap-1 p-2.5 rounded-xl transition-all",
                    unlocked ? "opacity-100" : "opacity-30",
                  )}
                  style={{
                    background: unlocked
                      ? "rgba(124,77,255,0.1)"
                      : "rgba(255,255,255,0.03)",
                    border: unlocked
                      ? "1px solid rgba(124,77,255,0.25)"
                      : "1px solid transparent",
                    boxShadow: unlocked
                      ? "0 0 12px oklch(0.62 0.22 270 / 0.15)"
                      : "none",
                  }}
                  data-ocid={`achievement-${id}`}
                >
                  <span
                    className={cn("text-2xl", unlocked && "animate-breathing")}
                    style={{ display: "inline-block" }}
                  >
                    {emoji}
                  </span>
                  <p className="text-[9px] text-center text-muted-foreground font-body leading-tight">
                    {label}
                  </p>
                  {!unlocked && (
                    <Lock className="w-3 h-3 text-muted-foreground/50" />
                  )}
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Share progress */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <button
            type="button"
            onClick={handleShare}
            className="w-full py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95"
            style={{
              background: "rgba(0,229,255,0.06)",
              border: "1px solid rgba(0,229,255,0.2)",
            }}
            data-ocid="profile-share-btn"
          >
            <Share2
              className="w-4 h-4"
              style={{ color: "oklch(0.68 0.21 188)" }}
            />
            <span
              className="text-sm font-medium font-body"
              style={{ color: "oklch(0.68 0.21 188)" }}
            >
              Share Your Aura Today 🌊
            </span>
          </button>
        </motion.div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex flex-col gap-2">
            {[
              { label: "Leaderboard", emoji: "🏆", to: ROUTES.LEADERBOARD },
              { label: "Daily Content", emoji: "📚", to: ROUTES.CONTENT },
              { label: "Mini Games", emoji: "🎮", to: ROUTES.GAMES },
            ].map(({ label, emoji, to }) => (
              <GlassCard
                key={label}
                hover
                glow="primary"
                onClick={() => navigate({ to })}
                data-ocid={`profile-link-${label.toLowerCase().replace(/\s/g, "-")}`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{emoji}</span>
                  <p className="text-sm font-medium font-body text-foreground">
                    {label}
                  </p>
                  <span className="text-muted-foreground ml-auto">›</span>
                </div>
              </GlassCard>
            ))}
          </div>
        </motion.div>

        {/* Settings row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="flex gap-2"
        >
          {settingsItems.map(({ Icon, label }) => (
            <button
              key={label}
              type="button"
              className="flex-1 py-3 rounded-2xl flex flex-col items-center gap-1 transition-all active:scale-95"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
              data-ocid={`profile-${label.toLowerCase()}-btn`}
            >
              <Icon className="w-4 h-4 text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground font-body">
                {label}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <button
            type="button"
            onClick={() => logout()}
            className="w-full py-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95"
            style={{
              background: "rgba(255,80,80,0.07)",
              border: "1px solid rgba(255,80,80,0.2)",
            }}
            data-ocid="logout-btn"
          >
            <LogOut className="w-4 h-4 text-destructive" />
            <span className="text-sm font-medium font-body text-destructive">
              Log Out
            </span>
          </button>
        </motion.div>
      </div>

      {showEdit && (
        <EditModal
          displayName={displayName}
          height={profile?.heightCm}
          weight={profile?.weightKg}
          goal={profile?.goalType}
          onClose={() => setShowEdit(false)}
          onSave={(vals) => {
            updateProfile(vals);
            setShowEdit(false);
            toast.success("Profile updated ✨");
          }}
        />
      )}

      <BottomNav />
    </div>
  );
}
