import Types "../types/meditation";
import MeditationLib "../lib/meditation";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

mixin (
  meditationSessions : List.List<MeditationLib.MeditationSession>,
  nextMeditationId : { var value : Nat },
) {

  // Log a new meditation session
  public shared ({ caller }) func logMeditationSession(input : Types.LogMeditationInput) : async Types.MeditationSessionPublic {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    let id = nextMeditationId.value;
    nextMeditationId.value += 1;
    let session = MeditationLib.logSession(meditationSessions, id, caller, input);
    session.toPublic();
  };

  // Mark a session as completed
  public shared ({ caller }) func completeMeditationSession(sessionId : Nat) : async () {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    MeditationLib.completeSession(meditationSessions, caller, sessionId);
  };

  // Get meditation sessions for the caller; optionally filter by date
  public shared query ({ caller }) func getMeditationSessions(date : ?Types.DateText) : async [Types.MeditationSessionPublic] {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    MeditationLib.getUserSessions(meditationSessions, caller, date);
  };
};
