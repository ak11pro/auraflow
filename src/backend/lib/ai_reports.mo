import Types "../types/ai_reports";
import Common "../types/common";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

module {
  public type SkinReport = Types.SkinReport;
  public type SkinReportPublic = Types.SkinReportPublic;
  public type HairReport = Types.HairReport;
  public type HairReportPublic = Types.HairReportPublic;

  // ── Skin ─────────────────────────────────────────────────────────────────────

  public func createSkinReport(
    reports : List.List<SkinReport>,
    nextId : Nat,
    userId : Common.UserId,
    input : Types.CreateSkinReportInput,
  ) : SkinReport {
    let report : SkinReport = {
      id = nextId;
      userId;
      timestamp = Time.now();
      imageUrl = input.imageUrl;
      var analysisResult = null;
      var morningRoutine = [];
      var nightRoutine = [];
      var dietPlan = null;
      var status = #pending;
    };
    reports.add(report);
    report;
  };

  public func updateSkinReport(
    reports : List.List<SkinReport>,
    input : Types.UpdateSkinReportInput,
  ) {
    switch (reports.find(func(r) { r.id == input.reportId })) {
      case (?report) {
        report.analysisResult := ?input.analysisResult;
        report.morningRoutine := input.morningRoutine;
        report.nightRoutine := input.nightRoutine;
        report.dietPlan := ?input.dietPlan;
        report.status := input.status;
      };
      case null { Runtime.trap("Skin report not found") };
    };
  };

  public func toSkinReportPublic(self : SkinReport) : SkinReportPublic {
    {
      id = self.id;
      userId = self.userId;
      timestamp = self.timestamp;
      imageUrl = self.imageUrl;
      analysisResult = self.analysisResult;
      morningRoutine = self.morningRoutine;
      nightRoutine = self.nightRoutine;
      dietPlan = self.dietPlan;
      status = self.status;
    };
  };

  public func getUserSkinReports(
    reports : List.List<SkinReport>,
    userId : Common.UserId,
  ) : [SkinReportPublic] {
    let userReports = reports.filter(func(r) { r.userId == userId });
    let sorted = userReports.sort(func(a, b) {
      if (a.timestamp > b.timestamp) #less
      else if (a.timestamp < b.timestamp) #greater
      else #equal
    });
    sorted.map<SkinReport, SkinReportPublic>(toSkinReportPublic).toArray();
  };

  // ── Hair ─────────────────────────────────────────────────────────────────────

  public func createHairReport(
    reports : List.List<HairReport>,
    nextId : Nat,
    userId : Common.UserId,
    input : Types.CreateHairReportInput,
  ) : HairReport {
    let report : HairReport = {
      id = nextId;
      userId;
      timestamp = Time.now();
      imageUrl = input.imageUrl;
      var analysisResult = null;
      var weeklyRoutine = [];
      var oilSuggestions = [];
      var dietPlan = null;
      var status = #pending;
    };
    reports.add(report);
    report;
  };

  public func updateHairReport(
    reports : List.List<HairReport>,
    input : Types.UpdateHairReportInput,
  ) {
    switch (reports.find(func(r) { r.id == input.reportId })) {
      case (?report) {
        report.analysisResult := ?input.analysisResult;
        report.weeklyRoutine := input.weeklyRoutine;
        report.oilSuggestions := input.oilSuggestions;
        report.dietPlan := ?input.dietPlan;
        report.status := input.status;
      };
      case null { Runtime.trap("Hair report not found") };
    };
  };

  public func toHairReportPublic(self : HairReport) : HairReportPublic {
    {
      id = self.id;
      userId = self.userId;
      timestamp = self.timestamp;
      imageUrl = self.imageUrl;
      analysisResult = self.analysisResult;
      weeklyRoutine = self.weeklyRoutine;
      oilSuggestions = self.oilSuggestions;
      dietPlan = self.dietPlan;
      status = self.status;
    };
  };

  public func getUserHairReports(
    reports : List.List<HairReport>,
    userId : Common.UserId,
  ) : [HairReportPublic] {
    let userReports = reports.filter(func(r) { r.userId == userId });
    let sorted = userReports.sort(func(a, b) {
      if (a.timestamp > b.timestamp) #less
      else if (a.timestamp < b.timestamp) #greater
      else #equal
    });
    sorted.map<HairReport, HairReportPublic>(toHairReportPublic).toArray();
  };
};
