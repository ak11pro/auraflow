import Types "../types/profile";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type UserProfile = Types.UserProfile;
  public type UserProfilePublic = Types.UserProfilePublic;
  public type CreateProfileInput = Types.CreateProfileInput;
  public type UpdateProfileInput = Types.UpdateProfileInput;

  // 30 days in nanoseconds (pre-computed literal to avoid M0014)
  let TRIAL_DURATION_NS : Int = 2_592_000_000_000_000;

  public func new(id : Common.UserId, input : CreateProfileInput) : UserProfile {
    let now = Time.now();
    {
      id;
      var username = input.username;
      var email = input.email;
      var height = null;
      var weight = null;
      var fitnessGoal = null;
      var profileImageUrl = null;
      createdAt = now;
      trialExpiresAt = now + TRIAL_DURATION_NS;
      var isPremium = false;
      var subscriptionExpiresAt = null;
    };
  };

  public func toPublic(self : UserProfile) : UserProfilePublic {
    {
      id = self.id;
      username = self.username;
      email = self.email;
      height = self.height;
      weight = self.weight;
      fitnessGoal = self.fitnessGoal;
      profileImageUrl = self.profileImageUrl;
      createdAt = self.createdAt;
      trialExpiresAt = self.trialExpiresAt;
      isPremium = self.isPremium;
      subscriptionExpiresAt = self.subscriptionExpiresAt;
      isTrialActive = isTrialActive(self);
    };
  };

  public func update(self : UserProfile, input : UpdateProfileInput) {
    switch (input.username) { case (?v) { self.username := v }; case null {} };
    switch (input.email) { case (?v) { self.email := v }; case null {} };
    switch (input.height) { case (?v) { self.height := ?v }; case null {} };
    switch (input.weight) { case (?v) { self.weight := ?v }; case null {} };
    switch (input.fitnessGoal) { case (?v) { self.fitnessGoal := ?v }; case null {} };
    switch (input.profileImageUrl) { case (?v) { self.profileImageUrl := ?v }; case null {} };
  };

  public func isTrialActive(self : UserProfile) : Bool {
    Time.now() < self.trialExpiresAt;
  };

  public func isPremiumActive(self : UserProfile) : Bool {
    if (self.isPremium) {
      switch (self.subscriptionExpiresAt) {
        case (?exp) { Time.now() < exp };
        case null { true };
      };
    } else {
      false;
    };
  };

  public func activatePremium(self : UserProfile, expiresAt : Int) {
    self.isPremium := true;
    self.subscriptionExpiresAt := ?expiresAt;
  };

  public func findById(profiles : List.List<UserProfile>, id : Common.UserId) : ?UserProfile {
    profiles.find(func(p) { p.id == id });
  };
};
