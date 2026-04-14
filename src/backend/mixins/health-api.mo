import Types "../types/health";
import HealthLib "../lib/health";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

mixin (
  healthLogs : List.List<HealthLib.HealthLog>,
  waterLogs : List.List<HealthLib.WaterLog>,
) {

  // Upsert a health log entry for the given date
  public shared ({ caller }) func upsertHealthLog(input : Types.UpsertHealthLogInput) : async Types.HealthLogPublic {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    HealthLib.upsertHealthLog(healthLogs, caller, input);
    let log = HealthLib.getOrCreateHealthLog(healthLogs, caller, input.date);
    log.toHealthLogPublic();
  };

  // Get all health logs for the caller
  public shared query ({ caller }) func getHealthLogs() : async [Types.HealthLogPublic] {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    HealthLib.getUserHealthLogs(healthLogs, caller);
  };

  // Log water intake for a date
  public shared ({ caller }) func logWater(input : Types.LogWaterInput) : async Types.WaterLogPublic {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    HealthLib.logWater(waterLogs, caller, input);
    let log = HealthLib.getOrCreateWaterLog(waterLogs, caller, input.date);
    log.toWaterLogPublic();
  };

  // Get all water logs for the caller
  public shared query ({ caller }) func getWaterLogs() : async [Types.WaterLogPublic] {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    HealthLib.getUserWaterLogs(waterLogs, caller);
  };
};
