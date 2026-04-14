// ============================================================
// AuraFlow — Shared TypeScript types
// ============================================================

export type UserGender = "male" | "female" | "other";

export interface UserProfile {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  gender?: UserGender;
  heightCm?: number;
  weightKg?: number;
  ageYears?: number;
  goalType?: FitnessGoal;
  isPremium: boolean;
  trialStartDate?: string; // ISO date string
  createdAt: string;
}

export type FitnessGoal =
  | "fat_loss"
  | "muscle_gain"
  | "six_pack"
  | "chest_focus"
  | "endurance"
  | "flexibility"
  | "general";

export interface DailyXp {
  date: string; // YYYY-MM-DD
  totalXp: number;
  completedTasks: string[]; // task IDs
}

export interface DailyTask {
  id: string;
  label: string;
  xpReward: number;
  category: TaskCategory;
  icon: string;
  completed: boolean;
}

export type TaskCategory =
  | "water"
  | "exercise"
  | "meditation"
  | "skincare"
  | "haircare"
  | "sleep"
  | "nutrition";

export interface HealthLog {
  date: string;
  caloriesIn: number;
  caloriesOut: number;
  sleepHours: number;
  sleepStart?: string;
  sleepEnd?: string;
  mood?: MoodLevel;
}

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export interface WaterLog {
  date: string;
  entries: WaterEntry[];
  totalMl: number;
  goalMl: number;
}

export interface WaterEntry {
  time: string;
  amountMl: number;
}

export interface SkinReport {
  id: string;
  createdAt: string;
  imageUrl?: string;
  acneLevel: 0 | 1 | 2 | 3 | 4 | 5;
  oilinessLevel: 0 | 1 | 2 | 3 | 4 | 5;
  smoothnessScore: number; // 0–100
  darkSpotsDetected: boolean;
  morningRoutine: RoutineStep[];
  nightRoutine: RoutineStep[];
  dietPlan: DietRecommendation;
  tips: string[];
}

export interface HairReport {
  id: string;
  createdAt: string;
  imageUrl?: string;
  densityScore: number; // 0–100
  hairFallLevel: 0 | 1 | 2 | 3 | 4 | 5;
  whiteHairPercent: number; // 0–100
  weeklyRoutine: RoutineStep[];
  oilRecommendations: string[];
  dietPlan: DietRecommendation;
  tips: string[];
}

export interface RoutineStep {
  time: string;
  step: string;
  product?: string;
  duration?: string;
}

export interface DietRecommendation {
  eat: string[];
  avoid: string[];
  supplements?: string[];
}

export interface FitnessPlan {
  id: string;
  goal: FitnessGoal;
  weeks: FitnessWeek[];
  createdAt: string;
}

export interface FitnessWeek {
  weekNumber: number;
  days: WorkoutDay[];
}

export interface WorkoutDay {
  dayLabel: string;
  exercises: Exercise[];
  isRestDay: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number | string;
  durationSeconds?: number;
  muscleGroup: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  instructions: string[];
  videoUrl?: string;
  animationUrl?: string;
}

export interface ExerciseLog {
  date: string;
  exercises: CompletedExercise[];
  totalCaloriesBurned: number;
  durationMinutes: number;
}

export interface CompletedExercise {
  exerciseId: string;
  exerciseName: string;
  setsCompleted: number;
  repsCompleted: number[];
}

export interface MeditationSession {
  id: string;
  type: MeditationType;
  durationMinutes: number;
  completedAt: string;
  mood?: MoodLevel;
}

export type MeditationType =
  | "focus"
  | "sleep"
  | "anxiety_relief"
  | "breathing"
  | "body_scan"
  | "loving_kindness";

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  text: string;
  timestamp: string;
  isAI?: boolean;
}

export interface DailyContent {
  id: string;
  type: "quote" | "story" | "speech";
  title: string;
  body: string;
  author?: string;
  date: string;
  tags?: string[];
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  avatarUrl?: string;
  weeklyXp: number;
  streak: number;
  level: number;
  isCurrentUser?: boolean;
}

export interface PremiumStatus {
  isPremium: boolean;
  trialDaysRemaining: number;
  xpBalance: number;
  canUnlockWithXp: boolean; // xpBalance >= 150
}

export interface AppState {
  profile: UserProfile | null;
  dailyXp: DailyXp | null;
  tasks: DailyTask[];
  premium: PremiumStatus | null;
  isInitialized: boolean;
}

// Game types
export interface GameResult {
  gameType: GameType;
  score: number;
  maxScore: number;
  playedAt: string;
}

export type GameType = "eye_test" | "breathing" | "ear_test" | "grip";

export interface BreathingPhase {
  phase: "inhale" | "hold" | "exhale" | "rest";
  durationSeconds: number;
  label: string;
}

// Nutrition types
export interface FoodAnalysis {
  foodName: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  vitamins: Record<string, string>;
  minerals: Record<string, string>;
  confidence: number; // 0–1
}
