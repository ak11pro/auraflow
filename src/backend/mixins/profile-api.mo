import Types "../types/profile";
import ProfileLib "../lib/profile";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

mixin (profiles : List.List<ProfileLib.UserProfile>) {

  // Create a new profile for the caller (idempotent — returns existing if already exists)
  public shared ({ caller }) func createProfile(input : Types.CreateProfileInput) : async Types.UserProfilePublic {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    switch (ProfileLib.findById(profiles, caller)) {
      case (?existing) { existing.toPublic() };
      case null {
        let profile = ProfileLib.new(caller, input);
        profile.toPublic();
      };
    };
  };

  // Retrieve the caller's profile
  public shared query ({ caller }) func getMyProfile() : async ?Types.UserProfilePublic {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    switch (ProfileLib.findById(profiles, caller)) {
      case (?p) { ?p.toPublic() };
      case null null;
    };
  };

  // Update the caller's profile fields
  public shared ({ caller }) func updateProfile(input : Types.UpdateProfileInput) : async Types.UserProfilePublic {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    switch (ProfileLib.findById(profiles, caller)) {
      case (?p) {
        p.update(input);
        p.toPublic();
      };
      case null { Runtime.trap("Profile not found: call createProfile first") };
    };
  };

  // Check whether the caller is in active trial or has active premium
  public shared query ({ caller }) func getPremiumStatus() : async { isTrialActive : Bool; isPremium : Bool; subscriptionExpiresAt : ?Int } {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    switch (ProfileLib.findById(profiles, caller)) {
      case (?p) {
        {
          isTrialActive = p.isTrialActive();
          isPremium = p.isPremiumActive();
          subscriptionExpiresAt = p.subscriptionExpiresAt;
        };
      };
      case null { { isTrialActive = false; isPremium = false; subscriptionExpiresAt = null } };
    };
  };

  // Record a premium subscription for the caller
  public shared ({ caller }) func activatePremium(expiresAt : Int) : async () {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    switch (ProfileLib.findById(profiles, caller)) {
      case (?p) { p.activatePremium(expiresAt) };
      case null { Runtime.trap("Profile not found: call createProfile first") };
    };
  };
};
