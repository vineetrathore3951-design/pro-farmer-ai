import Common "common";

module {
  public type DiseasePrediction = {
    diseaseName : Text;
    confidence : Nat;
    isHealthy : Bool;
    preventionTips : [Text];
    diseaseInfo : Text;
  };

  public type ScanRecord = {
    id : Common.Id;
    diseaseName : Text;
    confidence : Nat;
    isHealthy : Bool;
    timestamp : Common.Timestamp;
  };
};
