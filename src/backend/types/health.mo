import Common "common";

module {
  public type UserId = Common.UserId;
  public type DateText = Common.DateText;

  public type Mood = {
    #calm;
    #focused;
    #high_energy;
    #stressed;
  };

  public type HealthLog = {
    userId : UserId;
    date : DateText;
    var caloriesIntake : ?Nat;
    var waterGlasses : ?Nat;
    var sleepHours : ?Float;
    var mood : ?Mood;
    var dailyNote : ?Text;
  };

  public type HealthLogPublic = {
    userId : UserId;
    date : DateText;
    caloriesIntake : ?Nat;
    waterGlasses : ?Nat;
    sleepHours : ?Float;
    mood : ?Mood;
    dailyNote : ?Text;
  };

  public type UpsertHealthLogInput = {
    date : DateText;
    caloriesIntake : ?Nat;
    waterGlasses : ?Nat;
    sleepHours : ?Float;
    mood : ?Mood;
    dailyNote : ?Text;
  };

  // Water log (separate granular tracking)
  public type WaterLog = {
    userId : UserId;
    date : DateText;
    var glasses : Nat;
    var goalGlasses : Nat; // default 8
  };

  public type WaterLogPublic = {
    userId : UserId;
    date : DateText;
    glasses : Nat;
    goalGlasses : Nat;
  };

  public type LogWaterInput = {
    date : DateText;
    glasses : Nat;
    goalGlasses : ?Nat;
  };
};
