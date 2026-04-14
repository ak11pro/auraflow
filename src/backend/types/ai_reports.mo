import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type ReportStatus = {
    #pending;
    #complete;
    #failed;
  };

  // ── Skin AI ──────────────────────────────────────────────────────────────────

  public type SkinAnalysisResult = {
    acneLevel : Nat;       // 0–10
    oilLevel : Nat;        // 0–10
    smoothnessScore : Nat; // 0–10
  };

  public type SkinDietPlan = {
    toEat : [Text];
    toAvoid : [Text];
  };

  public type SkinReport = {
    id : Nat;
    userId : UserId;
    timestamp : Timestamp;
    imageUrl : Text;
    var analysisResult : ?SkinAnalysisResult;
    var morningRoutine : [Text];
    var nightRoutine : [Text];
    var dietPlan : ?SkinDietPlan;
    var status : ReportStatus;
  };

  public type SkinReportPublic = {
    id : Nat;
    userId : UserId;
    timestamp : Timestamp;
    imageUrl : Text;
    analysisResult : ?SkinAnalysisResult;
    morningRoutine : [Text];
    nightRoutine : [Text];
    dietPlan : ?SkinDietPlan;
    status : ReportStatus;
  };

  public type CreateSkinReportInput = {
    imageUrl : Text;
  };

  public type UpdateSkinReportInput = {
    reportId : Nat;
    analysisResult : SkinAnalysisResult;
    morningRoutine : [Text];
    nightRoutine : [Text];
    dietPlan : SkinDietPlan;
    status : ReportStatus;
  };

  // ── Hair AI ──────────────────────────────────────────────────────────────────

  public type HairAnalysisResult = {
    densityScore : Nat;   // 0–10
    hairfallLevel : Nat;  // 0–10
    greyPercent : Nat;    // 0–100
  };

  public type HairReport = {
    id : Nat;
    userId : UserId;
    timestamp : Timestamp;
    imageUrl : Text;
    var analysisResult : ?HairAnalysisResult;
    var weeklyRoutine : [Text];
    var oilSuggestions : [Text];
    var dietPlan : ?SkinDietPlan; // reuse foods to eat/avoid shape
    var status : ReportStatus;
  };

  public type HairReportPublic = {
    id : Nat;
    userId : UserId;
    timestamp : Timestamp;
    imageUrl : Text;
    analysisResult : ?HairAnalysisResult;
    weeklyRoutine : [Text];
    oilSuggestions : [Text];
    dietPlan : ?SkinDietPlan;
    status : ReportStatus;
  };

  public type CreateHairReportInput = {
    imageUrl : Text;
  };

  public type UpdateHairReportInput = {
    reportId : Nat;
    analysisResult : HairAnalysisResult;
    weeklyRoutine : [Text];
    oilSuggestions : [Text];
    dietPlan : SkinDietPlan;
    status : ReportStatus;
  };
};
