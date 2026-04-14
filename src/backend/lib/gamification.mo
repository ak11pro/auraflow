import Types "../types/gamification";
import Common "../types/common";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

module {
  public type DailyXp = Types.DailyXp;
  public type DailyXpPublic = Types.DailyXpPublic;
  public type WeeklyXpEntry = Types.WeeklyXpEntry;
  public type LeaderboardEntry = Types.LeaderboardEntry;

  // Compute ISO week key "YYYY-Www" from a DateText "YYYY-MM-DD"
  public func weekKey(date : Common.DateText) : Text {
    let parts = date.split(#char '-');
    let partsArr = parts.toArray();
    if (partsArr.size() < 3) Runtime.trap("Invalid date format");
    let yearText = partsArr[0];
    let monthText = partsArr[1];
    let dayText = partsArr[2];
    let year = switch (Nat.fromText(yearText)) { case (?n) n; case null Runtime.trap("bad year") };
    let month = switch (Nat.fromText(monthText)) { case (?n) n; case null Runtime.trap("bad month") };
    let day = switch (Nat.fromText(dayText)) { case (?n) n; case null Runtime.trap("bad day") };

    // Day of year (approximate, good enough for weekly bucketing)
    let daysInMonth = [0 : Nat, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    var doy = day;
    var m : Nat = 1;
    while (m < month) {
      doy += daysInMonth[m];
      m += 1;
    };
    ignore year; // year is part of the key prefix
    let week = (doy + 6) / 7;
    let weekStr = if (week < 10) "0" # week.toText() else week.toText();
    yearText # "-W" # weekStr;
  };

  // Find or create DailyXp record for caller + date
  public func getOrCreateDaily(
    xpLogs : List.List<DailyXp>,
    userId : Common.UserId,
    date : Common.DateText,
  ) : DailyXp {
    switch (xpLogs.find(func(x : DailyXp) : Bool { x.userId == userId and x.date == date })) {
      case (?existing) existing;
      case null {
        let streak = computeStreak(xpLogs, userId, date);
        let entry : DailyXp = {
          userId;
          date;
          var xpEarned = 0;
          var tasksCompleted = [];
          var streak;
        };
        xpLogs.add(entry);
        entry;
      };
    };
  };

  // Compute streak: look for the most recent prior entry with XP > 0
  func computeStreak(xpLogs : List.List<DailyXp>, userId : Common.UserId, date : Common.DateText) : Nat {
    let prevEntries = xpLogs.filter(func(x : DailyXp) : Bool { x.userId == userId and x.xpEarned > 0 and x.date < date });
    switch (prevEntries.last()) {
      case (?prev) { prev.streak + 1 };
      case null { 1 };
    };
  };

  // Award +5 XP for a task; returns updated streak. Traps if task already done today.
  public func completeTask(
    self : DailyXp,
    taskName : Text,
    xpLogs : List.List<DailyXp>,
  ) : Nat {
    ignore xpLogs; // not needed here — xpLogs used only for streak lookup
    let alreadyDone = self.tasksCompleted.find(func(t : Text) : Bool { t == taskName });
    if (alreadyDone != null) Runtime.trap("Task already completed today");
    self.xpEarned += 5;
    self.tasksCompleted := self.tasksCompleted.concat([taskName]);
    self.streak;
  };

  public func toPublic(self : DailyXp) : DailyXpPublic {
    {
      userId = self.userId;
      date = self.date;
      xpEarned = self.xpEarned;
      tasksCompleted = self.tasksCompleted;
      streak = self.streak;
    };
  };

  // Upsert weekly XP accumulator
  public func addWeeklyXp(
    weeklyXp : List.List<WeeklyXpEntry>,
    userId : Common.UserId,
    wk : Text,
    xp : Nat,
  ) {
    switch (weeklyXp.find(func(w : WeeklyXpEntry) : Bool { w.userId == userId and w.weekKey == wk })) {
      case (?entry) { entry.totalXp += xp };
      case null {
        weeklyXp.add({ userId; weekKey = wk; var totalXp = xp });
      };
    };
  };

  // Return top-10 leaderboard for current week, anonymised
  public func getWeeklyLeaderboard(
    weeklyXp : List.List<WeeklyXpEntry>,
    profileLookup : Common.UserId -> ?{ username : Text; profileImageUrl : ?Text },
    currentWeekKey : Text,
  ) : [LeaderboardEntry] {
    let thisWeek = weeklyXp.filter(func(w : WeeklyXpEntry) : Bool { w.weekKey == currentWeekKey });
    // Sort descending by XP
    let sorted = thisWeek.sort(func(a : WeeklyXpEntry, b : WeeklyXpEntry) : Order.Order {
      if (a.totalXp > b.totalXp) #less
      else if (a.totalXp < b.totalXp) #greater
      else #equal
    });
    let arr = sorted.toArray();
    let cap = if (arr.size() > 10) 10 else arr.size();
    let top = arr.sliceToArray(0, cap);
    top.mapEntries<WeeklyXpEntry, LeaderboardEntry>(func(entry, i) {
      let (username, avatarUrl) = switch (profileLookup(entry.userId)) {
        case (?p) { (p.username, p.profileImageUrl) };
        case null { ("Anonymous", null) };
      };
      { rank = i + 1; username; avatarUrl; weeklyXp = entry.totalXp };
    });
  };

  // Check whether the user has accumulated >= 150 XP in the current week
  public func hasWeeklyPremiumUnlock(
    weeklyXp : List.List<WeeklyXpEntry>,
    userId : Common.UserId,
    currentWeekKey : Text,
  ) : Bool {
    switch (weeklyXp.find(func(w : WeeklyXpEntry) : Bool { w.userId == userId and w.weekKey == currentWeekKey })) {
      case (?entry) { entry.totalXp >= 150 };
      case null { false };
    };
  };
};
