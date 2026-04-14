import Types "../types/fitness";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type FitnessPlan = Types.FitnessPlan;
  public type FitnessPlanPublic = Types.FitnessPlanPublic;
  public type ExerciseLog = Types.ExerciseLog;

  public func createPlan(
    plans : List.List<FitnessPlan>,
    nextId : Nat,
    userId : Common.UserId,
    input : Types.CreateFitnessPlanInput,
  ) : FitnessPlan {
    let plan : FitnessPlan = {
      id = nextId;
      userId;
      height = input.height;
      weight = input.weight;
      goal = input.goal;
      var aiGeneratedPlan = input.aiGeneratedPlan;
      createdAt = Time.now();
    };
    plans.add(plan);
    plan;
  };

  public func toPlanPublic(self : FitnessPlan) : FitnessPlanPublic {
    {
      id = self.id;
      userId = self.userId;
      height = self.height;
      weight = self.weight;
      goal = self.goal;
      aiGeneratedPlan = self.aiGeneratedPlan;
      createdAt = self.createdAt;
    };
  };

  public func getUserPlans(
    plans : List.List<FitnessPlan>,
    userId : Common.UserId,
  ) : [FitnessPlanPublic] {
    plans.filter(func(p) { p.userId == userId })
      .map<FitnessPlan, FitnessPlanPublic>(toPlanPublic)
      .toArray();
  };

  public func logExercise(
    logs : List.List<ExerciseLog>,
    nextId : Nat,
    userId : Common.UserId,
    input : Types.LogExerciseInput,
  ) : ExerciseLog {
    let entry : ExerciseLog = {
      id = nextId;
      userId;
      date = input.date;
      exerciseName = input.exerciseName;
      sets = input.sets;
      reps = input.reps;
      durationMinutes = input.durationMinutes;
      notes = input.notes;
    };
    logs.add(entry);
    entry;
  };

  public func getUserExerciseLogs(
    logs : List.List<ExerciseLog>,
    userId : Common.UserId,
    date : ?Common.DateText,
  ) : [ExerciseLog] {
    logs.filter(func(l) {
      l.userId == userId and (switch date { case (?d) l.date == d; case null true })
    }).toArray();
  };
};
