import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type DateText = Common.DateText;

  // XP earned on a specific date
  public type DailyXp = {
    userId : UserId;
    date : DateText;
    var xpEarned : Nat;
    var tasksCompleted : [Text];
    var streak : Nat; // consecutive days including this day
  };

  // Immutable version for API
  public type DailyXpPublic = {
    userId : UserId;
    date : DateText;
    xpEarned : Nat;
    tasksCompleted : [Text];
    streak : Nat;
  };

  // Leaderboard entry (anonymous — username + avatar only)
  public type LeaderboardEntry = {
    rank : Nat;
    username : Text;
    avatarUrl : ?Text;
    weeklyXp : Nat;
  };

  // Internal weekly XP accumulator keyed by (userId, weekKey "YYYY-Www")
  public type WeeklyXpEntry = {
    userId : UserId;
    weekKey : Text;
    var totalXp : Nat;
  };

  public type CompleteTaskInput = {
    taskName : Text;
  };
};
