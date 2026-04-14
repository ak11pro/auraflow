import Types "../types/health";
import Common "../types/common";
import List "mo:core/List";

module {
  public type HealthLog = Types.HealthLog;
  public type HealthLogPublic = Types.HealthLogPublic;
  public type WaterLog = Types.WaterLog;
  public type WaterLogPublic = Types.WaterLogPublic;

  public func getOrCreateHealthLog(
    logs : List.List<HealthLog>,
    userId : Common.UserId,
    date : Common.DateText,
  ) : HealthLog {
    switch (logs.find(func(l) { l.userId == userId and l.date == date })) {
      case (?existing) existing;
      case null {
        let entry : HealthLog = {
          userId;
          date;
          var caloriesIntake = null;
          var waterGlasses = null;
          var sleepHours = null;
          var mood = null;
          var dailyNote = null;
        };
        logs.add(entry);
        entry;
      };
    };
  };

  public func upsertHealthLog(
    logs : List.List<HealthLog>,
    userId : Common.UserId,
    input : Types.UpsertHealthLogInput,
  ) {
    let log = getOrCreateHealthLog(logs, userId, input.date);
    switch (input.caloriesIntake) { case (?v) { log.caloriesIntake := ?v }; case null {} };
    switch (input.waterGlasses)   { case (?v) { log.waterGlasses := ?v }; case null {} };
    switch (input.sleepHours)     { case (?v) { log.sleepHours := ?v }; case null {} };
    switch (input.mood)           { case (?v) { log.mood := ?v }; case null {} };
    switch (input.dailyNote)      { case (?v) { log.dailyNote := ?v }; case null {} };
  };

  public func toHealthLogPublic(self : HealthLog) : HealthLogPublic {
    {
      userId = self.userId;
      date = self.date;
      caloriesIntake = self.caloriesIntake;
      waterGlasses = self.waterGlasses;
      sleepHours = self.sleepHours;
      mood = self.mood;
      dailyNote = self.dailyNote;
    };
  };

  public func getOrCreateWaterLog(
    logs : List.List<WaterLog>,
    userId : Common.UserId,
    date : Common.DateText,
  ) : WaterLog {
    switch (logs.find(func(l) { l.userId == userId and l.date == date })) {
      case (?existing) existing;
      case null {
        let entry : WaterLog = {
          userId;
          date;
          var glasses = 0;
          var goalGlasses = 8;
        };
        logs.add(entry);
        entry;
      };
    };
  };

  public func logWater(
    logs : List.List<WaterLog>,
    userId : Common.UserId,
    input : Types.LogWaterInput,
  ) {
    let log = getOrCreateWaterLog(logs, userId, input.date);
    let goal = switch (input.goalGlasses) { case (?g) g; case null log.goalGlasses };
    log.goalGlasses := goal;
    let newGlasses = log.glasses + input.glasses;
    log.glasses := if (newGlasses > goal) goal else newGlasses;
  };

  public func toWaterLogPublic(self : WaterLog) : WaterLogPublic {
    {
      userId = self.userId;
      date = self.date;
      glasses = self.glasses;
      goalGlasses = self.goalGlasses;
    };
  };

  public func getUserHealthLogs(
    logs : List.List<HealthLog>,
    userId : Common.UserId,
  ) : [HealthLogPublic] {
    let userLogs = logs.filter(func(l) { l.userId == userId });
    let sorted = userLogs.sort(func(a, b) {
      if (a.date > b.date) #less
      else if (a.date < b.date) #greater
      else #equal
    });
    sorted.map<HealthLog, HealthLogPublic>(toHealthLogPublic).toArray();
  };

  public func getUserWaterLogs(
    logs : List.List<WaterLog>,
    userId : Common.UserId,
  ) : [WaterLogPublic] {
    let userLogs = logs.filter(func(l) { l.userId == userId });
    let sorted = userLogs.sort(func(a, b) {
      if (a.date > b.date) #less
      else if (a.date < b.date) #greater
      else #equal
    });
    sorted.map<WaterLog, WaterLogPublic>(toWaterLogPublic).toArray();
  };
};
