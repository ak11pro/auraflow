import Types "../types/meditation";
import Common "../types/common";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

module {
  public type MeditationSession = Types.MeditationSession;
  public type MeditationSessionPublic = Types.MeditationSessionPublic;

  public func logSession(
    sessions : List.List<MeditationSession>,
    nextId : Nat,
    userId : Common.UserId,
    input : Types.LogMeditationInput,
  ) : MeditationSession {
    let session : MeditationSession = {
      id = nextId;
      userId;
      date = input.date;
      durationMinutes = input.durationMinutes;
      sessionType = input.sessionType;
      var completed = input.completed;
    };
    sessions.add(session);
    session;
  };

  public func completeSession(
    sessions : List.List<MeditationSession>,
    userId : Common.UserId,
    sessionId : Nat,
  ) {
    switch (sessions.find(func(s) { s.id == sessionId and s.userId == userId })) {
      case (?session) { session.completed := true };
      case null { Runtime.trap("Session not found") };
    };
  };

  public func toPublic(self : MeditationSession) : MeditationSessionPublic {
    {
      id = self.id;
      userId = self.userId;
      date = self.date;
      durationMinutes = self.durationMinutes;
      sessionType = self.sessionType;
      completed = self.completed;
    };
  };

  public func getUserSessions(
    sessions : List.List<MeditationSession>,
    userId : Common.UserId,
    date : ?Common.DateText,
  ) : [MeditationSessionPublic] {
    sessions.filter(func(s) {
      s.userId == userId and (switch date { case (?d) s.date == d; case null true })
    }).map<MeditationSession, MeditationSessionPublic>(toPublic).toArray();
  };
};
