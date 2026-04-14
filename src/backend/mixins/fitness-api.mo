import Types "../types/fitness";
import FitnessLib "../lib/fitness";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

mixin (
  fitnessPlans : List.List<FitnessLib.FitnessPlan>,
  exerciseLogs : List.List<FitnessLib.ExerciseLog>,
  nextFitnessId : { var value : Nat },
) {

  // Create a new AI-generated fitness plan for the caller
  public shared ({ caller }) func createFitnessPlan(input : Types.CreateFitnessPlanInput) : async Types.FitnessPlanPublic {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    let id = nextFitnessId.value;
    nextFitnessId.value += 1;
    let plan = FitnessLib.createPlan(fitnessPlans, id, caller, input);
    plan.toPlanPublic();
  };

  // Get all fitness plans for the caller
  public shared query ({ caller }) func getMyFitnessPlans() : async [Types.FitnessPlanPublic] {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    FitnessLib.getUserPlans(fitnessPlans, caller);
  };

  // Log an exercise session
  public shared ({ caller }) func logExercise(input : Types.LogExerciseInput) : async Types.ExerciseLog {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    let id = nextFitnessId.value;
    nextFitnessId.value += 1;
    FitnessLib.logExercise(exerciseLogs, id, caller, input);
  };

  // Get exercise logs; optionally filter by date
  public shared query ({ caller }) func getExerciseLogs(date : ?Types.DateText) : async [Types.ExerciseLog] {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    FitnessLib.getUserExerciseLogs(exerciseLogs, caller, date);
  };
};
