import DiseaseTypes "../types/disease";
import Common "../types/common";
import List "mo:core/List";

module {
  public type ScanHistory = List.List<DiseaseTypes.ScanRecord>;
  public type Counter = { var value : Nat };

  public func analyzePlantDisease(
    _imageDescription : Text,
    callCounter : Counter
  ) : DiseaseTypes.DiseasePrediction {
    let idx = callCounter.value % 10;
    callCounter.value += 1;
    // ~30% healthy (indices 0,1,2 of 10)
    if (idx < 3) {
      {
        diseaseName = "Healthy Plant";
        confidence = 98;
        isHealthy = true;
        preventionTips = [
          "Continue regular watering schedule",
          "Maintain proper soil nutrition",
          "Ensure adequate sunlight exposure"
        ];
        diseaseInfo = "Your plant appears healthy with no signs of disease. Regular monitoring and care will keep it thriving.";
      };
    } else if (idx < 5) {
      {
        diseaseName = "Tomato Early Blight";
        confidence = 89;
        isHealthy = false;
        preventionTips = [
          "Apply copper-based fungicide every 7-10 days",
          "Remove and destroy infected leaves immediately",
          "Avoid overhead watering to reduce moisture",
          "Rotate crops to prevent soil-borne reinfection"
        ];
        diseaseInfo = "Tomato Early Blight (Alternaria solani) causes dark spots with concentric rings on lower leaves, spreading upward. Warm humid conditions accelerate spread.";
      };
    } else if (idx < 7) {
      {
        diseaseName = "Leaf Spot";
        confidence = 78;
        isHealthy = false;
        preventionTips = [
          "Use neem oil or sulfur-based spray",
          "Remove affected leaves and dispose away from field",
          "Improve air circulation between plants"
        ];
        diseaseInfo = "Leaf Spot is caused by fungal or bacterial pathogens. It appears as small, water-soaked spots that enlarge and turn brown or black, reducing photosynthesis.";
      };
    } else if (idx < 9) {
      {
        diseaseName = "Powdery Mildew";
        confidence = 82;
        isHealthy = false;
        preventionTips = [
          "Spray potassium bicarbonate or baking soda solution",
          "Increase plant spacing for better airflow",
          "Avoid excessive nitrogen fertilization"
        ];
        diseaseInfo = "Powdery Mildew creates white powdery coating on leaves and stems. It thrives in dry conditions with high humidity and can severely limit plant growth.";
      };
    } else {
      {
        diseaseName = "Rice Blast";
        confidence = 91;
        isHealthy = false;
        preventionTips = [
          "Apply tricyclazole or isoprothiolane fungicide",
          "Use blast-resistant rice varieties",
          "Avoid excessive nitrogen — split applications",
          "Drain and dry fields periodically"
        ];
        diseaseInfo = "Rice Blast (Magnaporthe oryzae) is one of the most destructive rice diseases worldwide. It infects leaves, nodes, and panicles, causing significant yield loss.";
      };
    };
  };

  public func saveScan(
    history : ScanHistory,
    _counter : Counter,
    result : DiseaseTypes.DiseasePrediction,
    timestamp : Common.Timestamp
  ) : () {
    let record : DiseaseTypes.ScanRecord = {
      id = history.size();
      diseaseName = result.diseaseName;
      confidence = result.confidence;
      isHealthy = result.isHealthy;
      timestamp;
    };
    history.add(record);
    // getScanHistory returns the most recent 20 via sliceToArray
  };

  public func getScanHistory(history : ScanHistory) : [DiseaseTypes.ScanRecord] {
    let size = history.size();
    let start : Int = if (size > 20) { size - 20 } else { 0 };
    history.sliceToArray(start, size);
  };
};
