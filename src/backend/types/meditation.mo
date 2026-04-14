import Common "common";

module {
  public type UserId = Common.UserId;
  public type DateText = Common.DateText;

  public type SessionType = {
    #focus;
    #sleep;
    #anxiety_relief;
  };

  public type MeditationSession = {
    id : Nat;
    userId : UserId;
    date : DateText;
    durationMinutes : Nat;
    sessionType : SessionType;
    var completed : Bool;
  };

  public type MeditationSessionPublic = {
    id : Nat;
    userId : UserId;
    date : DateText;
    durationMinutes : Nat;
    sessionType : SessionType;
    completed : Bool;
  };

  public type LogMeditationInput = {
    date : DateText;
    durationMinutes : Nat;
    sessionType : SessionType;
    completed : Bool;
  };
};
