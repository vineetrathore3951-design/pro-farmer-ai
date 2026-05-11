import CropTypes "../types/crop";
import Common "../types/common";
import CropLib "../lib/crop";

mixin (
  cropHistory : CropLib.CropHistory,
  cropCounter : CropLib.Counter
) {
  public func recommendCrop(params : CropTypes.CropParams) : async [CropTypes.CropRecommendation] {
    CropLib.recommendCrop(params);
  };

  public func saveCropHistory(
    params : CropTypes.CropParams,
    results : [CropTypes.CropRecommendation],
    timestamp : Common.Timestamp
  ) : async () {
    CropLib.saveHistory(cropHistory, cropCounter, params, results, timestamp);
  };

  public query func getCropHistory() : async [CropTypes.CropHistoryRecord] {
    CropLib.getCropHistory(cropHistory);
  };
};
