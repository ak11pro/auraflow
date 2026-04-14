import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type DateText = Common.DateText;

  public type FitnessGoal = {
    #fat_loss;
    #muscle_gain;
    #six_pack;
    #chest_focus;
    #maintenance;
  };

  public type FitnessPlan = {
    id : Nat;
    userId : UserId;
    height : Float;
    weight : Float;
    goal : FitnessGoal;
    var aiGeneratedPlan : Text; // weekly schedule as text
    createdAt : Timestamp;
  };

  public type FitnessPlanPublic = {
    id : Nat;
    userId : UserId;
    height : Float;
    weight : Float;
    goal : FitnessGoal;
    aiGeneratedPlan : Text;
    createdAt : Timestamp;
  };

  public type CreateFitnessPlanInput = {
    height : Float;
    weight : Float;
    goal : FitnessGoal;
    aiGeneratedPlan : Text;
  };

  public type ExerciseLog = {
    id : Nat;
    userId : UserId;
    date : DateText;
    exerciseName : Text;
    sets : ?Nat;
    reps : ?Nat;
    durationMinutes : ?Nat;
    notes : ?Text;
  };

  public type LogExerciseInput = {
    date : DateText;
    exerciseName : Text;
    sets : ?Nat;
    reps : ?Nat;
    durationMinutes : ?Nat;
    notes : ?Text;
  };
};
