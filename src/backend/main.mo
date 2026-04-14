import List "mo:core/List";

import ProfileLib "lib/profile";
import GamificationLib "lib/gamification";
import HealthLib "lib/health";
import AiReportsLib "lib/ai_reports";
import FitnessLib "lib/fitness";
import MeditationLib "lib/meditation";
import ChatLib "lib/chat";
import ContentLib "lib/content";

import ProfileApi "mixins/profile-api";
import GamificationApi "mixins/gamification-api";
import HealthApi "mixins/health-api";
import AiReportsApi "mixins/ai-reports-api";
import FitnessApi "mixins/fitness-api";
import MeditationApi "mixins/meditation-api";
import ChatApi "mixins/chat-api";
import ContentApi "mixins/content-api";

actor {
  // ── Profile ──────────────────────────────────────────────────────────────────
  let profiles = List.empty<ProfileLib.UserProfile>();

  // ── Gamification ─────────────────────────────────────────────────────────────
  let xpLogs    = List.empty<GamificationLib.DailyXp>();
  let weeklyXp  = List.empty<GamificationLib.WeeklyXpEntry>();

  // ── Health ───────────────────────────────────────────────────────────────────
  let healthLogs = List.empty<HealthLib.HealthLog>();
  let waterLogs  = List.empty<HealthLib.WaterLog>();

  // ── AI Reports ───────────────────────────────────────────────────────────────
  let skinReports  = List.empty<AiReportsLib.SkinReport>();
  let hairReports  = List.empty<AiReportsLib.HairReport>();
  let nextReportId = { var value : Nat = 0 };

  // ── Fitness ──────────────────────────────────────────────────────────────────
  let fitnessPlans  = List.empty<FitnessLib.FitnessPlan>();
  let exerciseLogs  = List.empty<FitnessLib.ExerciseLog>();
  let nextFitnessId = { var value : Nat = 0 };

  // ── Meditation ───────────────────────────────────────────────────────────────
  let meditationSessions = List.empty<MeditationLib.MeditationSession>();
  let nextMeditationId = { var value : Nat = 0 };

  // ── Chat ─────────────────────────────────────────────────────────────────────
  let chatMessages = List.empty<ChatLib.ChatMessage>();
  let nextChatId = { var value : Nat = 0 };

  // ── Daily Content ─────────────────────────────────────────────────────────────
  let contentItems = List.empty<ContentLib.DailyContent>();
  let nextContentId = { var value : Nat = 0 };

  // ── Mixin composition ────────────────────────────────────────────────────────
  include ProfileApi(profiles);
  include GamificationApi(xpLogs, weeklyXp, profiles);
  include HealthApi(healthLogs, waterLogs);
  include AiReportsApi(skinReports, hairReports, nextReportId);
  include FitnessApi(fitnessPlans, exerciseLogs, nextFitnessId);
  include MeditationApi(meditationSessions, nextMeditationId);
  include ChatApi(chatMessages, nextChatId);
  include ContentApi(contentItems, nextContentId);

  // Seed starter quotes on first deployment (idempotent — no-op if already seeded)
  seedContent();
};
