import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MeditationSessionPublic {
    id: bigint;
    sessionType: SessionType;
    userId: UserId;
    date: DateText;
    completed: boolean;
    durationMinutes: bigint;
}
export type Timestamp = bigint;
export interface LeaderboardEntry {
    username: string;
    weeklyXp: bigint;
    rank: bigint;
    avatarUrl?: string;
}
export interface DailyContent {
    id: bigint;
    contentType: ContentType;
    createdAt: Timestamp;
    text: string;
    author?: string;
}
export interface CreateSkinReportInput {
    imageUrl: string;
}
export interface HealthLogPublic {
    waterGlasses?: bigint;
    dailyNote?: string;
    userId: UserId;
    date: DateText;
    mood?: Mood;
    caloriesIntake?: bigint;
    sleepHours?: number;
}
export interface ExerciseLog {
    id: bigint;
    userId: UserId;
    date: DateText;
    reps?: bigint;
    sets?: bigint;
    durationMinutes?: bigint;
    notes?: string;
    exerciseName: string;
}
export interface WaterLogPublic {
    glasses: bigint;
    goalGlasses: bigint;
    userId: UserId;
    date: DateText;
}
export interface CreateFitnessPlanInput {
    weight: number;
    height: number;
    goal: FitnessGoal;
    aiGeneratedPlan: string;
}
export interface LogExerciseInput {
    date: DateText;
    reps?: bigint;
    sets?: bigint;
    durationMinutes?: bigint;
    notes?: string;
    exerciseName: string;
}
export interface CreateProfileInput {
    username: string;
    email: string;
}
export type DateText = string;
export interface LogWaterInput {
    glasses: bigint;
    goalGlasses?: bigint;
    date: DateText;
}
export interface ChatMessage {
    id: bigint;
    content: string;
    userId: UserId;
    role: MessageRole;
    timestamp: Timestamp;
}
export interface CreateHairReportInput {
    imageUrl: string;
}
export interface SendMessageInput {
    content: string;
    role: MessageRole;
}
export interface SkinAnalysisResult {
    oilLevel: bigint;
    acneLevel: bigint;
    smoothnessScore: bigint;
}
export interface DailyXpPublic {
    streak: bigint;
    userId: UserId;
    date: DateText;
    tasksCompleted: Array<string>;
    xpEarned: bigint;
}
export interface UpsertHealthLogInput {
    waterGlasses?: bigint;
    dailyNote?: string;
    date: DateText;
    mood?: Mood;
    caloriesIntake?: bigint;
    sleepHours?: number;
}
export interface UpdateHairReportInput {
    status: ReportStatus;
    analysisResult: HairAnalysisResult;
    oilSuggestions: Array<string>;
    dietPlan: SkinDietPlan;
    reportId: bigint;
    weeklyRoutine: Array<string>;
}
export interface UserProfilePublic {
    id: UserId;
    weight?: number;
    height?: number;
    isTrialActive: boolean;
    username: string;
    fitnessGoal?: FitnessGoal;
    isPremium: boolean;
    createdAt: Timestamp;
    email: string;
    subscriptionExpiresAt?: Timestamp;
    profileImageUrl?: string;
    trialExpiresAt: Timestamp;
}
export interface FitnessPlanPublic {
    id: bigint;
    weight: number;
    height: number;
    userId: UserId;
    goal: FitnessGoal;
    createdAt: Timestamp;
    aiGeneratedPlan: string;
}
export type UserId = Principal;
export interface UpdateSkinReportInput {
    status: ReportStatus;
    analysisResult: SkinAnalysisResult;
    nightRoutine: Array<string>;
    morningRoutine: Array<string>;
    dietPlan: SkinDietPlan;
    reportId: bigint;
}
export interface UpdateProfileInput {
    weight?: number;
    height?: number;
    username?: string;
    fitnessGoal?: FitnessGoal;
    email?: string;
    profileImageUrl?: string;
}
export interface HairReportPublic {
    id: bigint;
    status: ReportStatus;
    analysisResult?: HairAnalysisResult;
    userId: UserId;
    imageUrl: string;
    timestamp: Timestamp;
    oilSuggestions: Array<string>;
    dietPlan?: SkinDietPlan;
    weeklyRoutine: Array<string>;
}
export interface SkinDietPlan {
    toEat: Array<string>;
    toAvoid: Array<string>;
}
export interface SkinReportPublic {
    id: bigint;
    status: ReportStatus;
    analysisResult?: SkinAnalysisResult;
    userId: UserId;
    nightRoutine: Array<string>;
    imageUrl: string;
    timestamp: Timestamp;
    morningRoutine: Array<string>;
    dietPlan?: SkinDietPlan;
}
export interface LogMeditationInput {
    sessionType: SessionType;
    date: DateText;
    completed: boolean;
    durationMinutes: bigint;
}
export interface HairAnalysisResult {
    greyPercent: bigint;
    hairfallLevel: bigint;
    densityScore: bigint;
}
export interface CompleteTaskInput {
    taskName: string;
}
export enum ContentType {
    quote = "quote",
    story = "story",
    motivational = "motivational"
}
export enum FitnessGoal {
    muscle_gain = "muscle_gain",
    maintenance = "maintenance",
    chest_focus = "chest_focus",
    six_pack = "six_pack",
    fat_loss = "fat_loss"
}
export enum MessageRole {
    user = "user",
    assistant = "assistant"
}
export enum Mood {
    focused = "focused",
    calm = "calm",
    stressed = "stressed",
    high_energy = "high_energy"
}
export enum ReportStatus {
    pending = "pending",
    complete = "complete",
    failed = "failed"
}
export enum SessionType {
    focus = "focus",
    anxiety_relief = "anxiety_relief",
    sleep = "sleep"
}
export interface backendInterface {
    activatePremium(expiresAt: bigint): Promise<void>;
    addContent(contentType: ContentType, text: string, author: string | null): Promise<DailyContent>;
    clearChatHistory(): Promise<void>;
    completeMeditationSession(sessionId: bigint): Promise<void>;
    completeTask(input: CompleteTaskInput): Promise<DailyXpPublic>;
    createFitnessPlan(input: CreateFitnessPlanInput): Promise<FitnessPlanPublic>;
    createHairReport(input: CreateHairReportInput): Promise<HairReportPublic>;
    createProfile(input: CreateProfileInput): Promise<UserProfilePublic>;
    createSkinReport(input: CreateSkinReportInput): Promise<SkinReportPublic>;
    getChatHistory(limit: bigint | null): Promise<Array<ChatMessage>>;
    getDailyQuote(): Promise<DailyContent | null>;
    getDailyXp(date: DateText): Promise<DailyXpPublic | null>;
    getExerciseLogs(date: DateText | null): Promise<Array<ExerciseLog>>;
    getHealthLogs(): Promise<Array<HealthLogPublic>>;
    getMeditationSessions(date: DateText | null): Promise<Array<MeditationSessionPublic>>;
    getMotivationalContent(contentType: ContentType): Promise<Array<DailyContent>>;
    getMyFitnessPlans(): Promise<Array<FitnessPlanPublic>>;
    getMyHairReports(): Promise<Array<HairReportPublic>>;
    getMyProfile(): Promise<UserProfilePublic | null>;
    getMySkinReports(): Promise<Array<SkinReportPublic>>;
    getPremiumStatus(): Promise<{
        isTrialActive: boolean;
        isPremium: boolean;
        subscriptionExpiresAt?: bigint;
    }>;
    getWaterLogs(): Promise<Array<WaterLogPublic>>;
    getWeeklyLeaderboard(): Promise<Array<LeaderboardEntry>>;
    hasWeeklyPremiumUnlock(): Promise<boolean>;
    logExercise(input: LogExerciseInput): Promise<ExerciseLog>;
    logMeditationSession(input: LogMeditationInput): Promise<MeditationSessionPublic>;
    logWater(input: LogWaterInput): Promise<WaterLogPublic>;
    sendChatMessage(input: SendMessageInput): Promise<ChatMessage>;
    updateHairReport(input: UpdateHairReportInput): Promise<void>;
    updateProfile(input: UpdateProfileInput): Promise<UserProfilePublic>;
    updateSkinReport(input: UpdateSkinReportInput): Promise<void>;
    upsertHealthLog(input: UpsertHealthLogInput): Promise<HealthLogPublic>;
}
