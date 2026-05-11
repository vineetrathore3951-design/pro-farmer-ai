import DiseaseTypes "../types/disease";
import Common "../types/common";
import DiseaseLib "../lib/disease";

mixin (
  scanHistory : DiseaseLib.ScanHistory,
  scanCounter : DiseaseLib.Counter
) {
  public func analyzePlantDisease(imageDescription : Text) : async DiseaseTypes.DiseasePrediction {
    DiseaseLib.analyzePlantDisease(imageDescription, scanCounter);
  };

  public func saveScanHistory(result : DiseaseTypes.DiseasePrediction, timestamp : Common.Timestamp) : async () {
    DiseaseLib.saveScan(scanHistory, scanCounter, result, timestamp);
  };

  public query func getScanHistory() : async [DiseaseTypes.ScanRecord] {
    DiseaseLib.getScanHistory(scanHistory);
  };
};
