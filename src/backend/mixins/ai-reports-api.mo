import Types "../types/ai_reports";
import AiReportsLib "../lib/ai_reports";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

mixin (
  skinReports : List.List<AiReportsLib.SkinReport>,
  hairReports : List.List<AiReportsLib.HairReport>,
  nextReportId : { var value : Nat },
) {

  // Submit a skin photo for AI analysis (returns report in pending status)
  public shared ({ caller }) func createSkinReport(input : Types.CreateSkinReportInput) : async Types.SkinReportPublic {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    let id = nextReportId.value;
    nextReportId.value += 1;
    let report = AiReportsLib.createSkinReport(skinReports, id, caller, input);
    report.toSkinReportPublic();
  };

  // (Admin/backend) Update skin report with AI results
  public shared ({ caller }) func updateSkinReport(input : Types.UpdateSkinReportInput) : async () {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    AiReportsLib.updateSkinReport(skinReports, input);
  };

  // Get all skin reports for the caller
  public shared query ({ caller }) func getMySkinReports() : async [Types.SkinReportPublic] {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    AiReportsLib.getUserSkinReports(skinReports, caller);
  };

  // Submit a hair photo for AI analysis
  public shared ({ caller }) func createHairReport(input : Types.CreateHairReportInput) : async Types.HairReportPublic {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    let id = nextReportId.value;
    nextReportId.value += 1;
    let report = AiReportsLib.createHairReport(hairReports, id, caller, input);
    report.toHairReportPublic();
  };

  // (Admin/backend) Update hair report with AI results
  public shared ({ caller }) func updateHairReport(input : Types.UpdateHairReportInput) : async () {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    AiReportsLib.updateHairReport(hairReports, input);
  };

  // Get all hair reports for the caller
  public shared query ({ caller }) func getMyHairReports() : async [Types.HairReportPublic] {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: must be logged in");
    AiReportsLib.getUserHairReports(hairReports, caller);
  };
};
