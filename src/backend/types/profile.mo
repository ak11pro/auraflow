import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type FitnessGoal = {
    #fat_loss;
    #muscle_gain;
    #six_pack;
    #chest_focus;
    #maintenance;
  };

  public type UserProfile = {
    id : UserId;
    var username : Text;
    var email : Text;
    var height : ?Float;   // cm
    var weight : ?Float;   // kg
    var fitnessGoal : ?FitnessGoal;
    var profileImageUrl : ?Text;
    createdAt : Timestamp;
    trialExpiresAt : Timestamp;      // createdAt + 30 days
    var isPremium : Bool;
    var subscriptionExpiresAt : ?Timestamp;
  };

  // Shared (immutable) version for API responses
  public type UserProfilePublic = {
    id : UserId;
    username : Text;
    email : Text;
    height : ?Float;
    weight : ?Float;
    fitnessGoal : ?FitnessGoal;
    profileImageUrl : ?Text;
    createdAt : Timestamp;
    trialExpiresAt : Timestamp;
    isPremium : Bool;
    subscriptionExpiresAt : ?Timestamp;
    isTrialActive : Bool;
  };

  public type CreateProfileInput = {
    username : Text;
    email : Text;
  };

  public type UpdateProfileInput = {
    username : ?Text;
    email : ?Text;
    height : ?Float;
    weight : ?Float;
    fitnessGoal : ?FitnessGoal;
    profileImageUrl : ?Text;
  };
};
