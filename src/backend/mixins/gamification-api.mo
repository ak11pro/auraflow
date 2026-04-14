import Types "../types/gamification";
import GamificationLib "../lib/gamification";
import ProfileLib "../lib/profile";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

mixin (
  xpLogs : List.List<GamificationLib.DailyXp>,
  weeklyXp : List.List<GamificationLib.WeeklyXpEntry>,
  profiles : List.List<ProfileLib.UserProfile>,
) {

  // Complete a named daily task; awards +5 XP and updates streak
  public shared ({ caller }) func completeTask(input : Types.CompleteTaskInput) : async Types.DailyXpPublic {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    // Derive today's date key from Time.now() (nanoseconds → day)
    let dayNs : Int = 86_400_000_000_000;
    let totalDays = (Time.now() / dayNs).toNat();
    // Convert day index to a date string (days since epoch 1970-01-01)
    let dateStr = daysToDate(totalDays);

    let daily = GamificationLib.getOrCreateDaily(xpLogs, caller, dateStr);
    ignore daily.completeTask(input.taskName, xpLogs);
    let wk = GamificationLib.weekKey(dateStr);
    GamificationLib.addWeeklyXp(weeklyXp, caller, wk, 5);
    daily.toPublic();
  };

  // Get caller's XP log for a specific date
  public shared query ({ caller }) func getDailyXp(date : Types.DateText) : async ?Types.DailyXpPublic {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    switch (xpLogs.find(func(x : GamificationLib.DailyXp) : Bool { x.userId == caller and x.date == date })) {
      case (?entry) { ?entry.toPublic() };
      case null null;
    };
  };

  // Get top-10 weekly leaderboard (anonymous: username + avatar only)
  public query func getWeeklyLeaderboard() : async [Types.LeaderboardEntry] {
    let dayNs : Int = 86_400_000_000_000;
    let totalDays = (Time.now() / dayNs).toNat();
    let dateStr = daysToDate(totalDays);
    let wk = GamificationLib.weekKey(dateStr);
    GamificationLib.getWeeklyLeaderboard(
      weeklyXp,
      func(uid) {
        switch (ProfileLib.findById(profiles, uid)) {
          case (?p) { ?{ username = p.username; profileImageUrl = p.profileImageUrl } };
          case null null;
        };
      },
      wk,
    );
  };

  // Check if the caller has earned >= 150 XP this week (premium unlock via XP)
  public shared query ({ caller }) func hasWeeklyPremiumUnlock() : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    let dayNs : Int = 86_400_000_000_000;
    let totalDays = (Time.now() / dayNs).toNat();
    let dateStr = daysToDate(totalDays);
    let wk = GamificationLib.weekKey(dateStr);
    GamificationLib.hasWeeklyPremiumUnlock(weeklyXp, caller, wk);
  };

  // Helper: convert days since Unix epoch to "YYYY-MM-DD"
  func daysToDate(days : Nat) : Text {
    // Gregorian calendar computation
    var z = days + 719468;
    var era : Nat = 0;
    if (z >= 0) { era := z / 146097 };
    let doe = z - era * 146097;
    let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y = yoe + era * 400;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = doy - (153 * mp + 2) / 5 + 1;
    let m = if (mp < 10) mp + 3 else mp - 9;
    let yr = if (m <= 2) y + 1 else y;

    let yrS = yr.toText();
    let mS = if (m < 10) "0" # m.toText() else m.toText();
    let dS = if (d < 10) "0" # d.toText() else d.toText();
    yrS # "-" # mS # "-" # dS;
  };
};
