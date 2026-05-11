import Common "common";

module {
  public type CropParams = {
    soilType : Text;
    season : Text;
    rainfall : Text;
    waterAvailable : Bool;
    tempRange : Text;
  };

  public type CropRecommendation = {
    cropName : Text;
    suitabilityScore : Nat;
    reason : Text;
    practices : [Text];
    emoji : Text;
  };

  public type CropHistoryRecord = {
    id : Common.Id;
    soilType : Text;
    season : Text;
    crops : [Text];
    timestamp : Common.Timestamp;
  };
};
