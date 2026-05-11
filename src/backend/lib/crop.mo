import CropTypes "../types/crop";
import Common "../types/common";
import List "mo:core/List";

module {
  public type CropHistory = List.List<CropTypes.CropHistoryRecord>;
  public type Counter = { var value : Nat };

  public func recommendCrop(params : CropTypes.CropParams) : [CropTypes.CropRecommendation] {
    let key = params.soilType # "|" # params.season;
    switch (key) {
      case ("Black|Kharif") {
        [
          { cropName = "Cotton"; suitabilityScore = 92; emoji = "🌿"; reason = "Black soil retains moisture well, ideal for cotton in Kharif season."; practices = ["Deep ploughing before sowing", "Apply FYM 10 t/ha at land preparation", "Irrigate at boll formation stage"] },
          { cropName = "Soybean"; suitabilityScore = 85; emoji = "🫘"; reason = "Black soil's high water-holding capacity suits soybean root development."; practices = ["Use certified seed with rhizobium inoculant", "Maintain 45 cm row spacing", "Harvest when 95% pods turn brown"] },
          { cropName = "Sorghum"; suitabilityScore = 78; emoji = "🌾"; reason = "Drought-tolerant sorghum performs well in black soil with moderate rainfall."; practices = ["Thin seedlings to 15 cm spacing", "Apply 40 kg N/ha in 2 splits", "Watch for shoot fly at seedling stage"] }
        ];
      };
      case ("Black|Rabi") {
        [
          { cropName = "Wheat"; suitabilityScore = 90; emoji = "🌾"; reason = "Black cotton soil with residual moisture is excellent for wheat in Rabi."; practices = ["Sow 100 kg seed/ha at 22.5 cm row spacing", "Apply 120 kg N in 3 splits", "Irrigate at crown root initiation and tillering"] },
          { cropName = "Mustard"; suitabilityScore = 82; emoji = "🌼"; reason = "Mustard thrives in black soil's alkaline pH and cool Rabi temperatures."; practices = ["Sow at 30 cm row spacing", "Apply 60 kg N/ha before sowing", "Control aphids with imidacloprid spray"] },
          { cropName = "Chickpea"; suitabilityScore = 75; emoji = "🫘"; reason = "Black soil's moisture retention supports chickpea without excess irrigation."; practices = ["Use Kabuli variety for premium market", "Treat seed with Rhizobium culture", "Apply 20 kg N + 40 kg P at sowing"] }
        ];
      };
      case ("Red|Kharif") {
        [
          { cropName = "Rice"; suitabilityScore = 88; emoji = "🌾"; reason = "Red laterite soil with Kharif rains provides good paddy growing conditions."; practices = ["Transplant 25-day-old seedlings", "Maintain 5 cm standing water", "Apply 60 kg N at transplanting and tillering"] },
          { cropName = "Maize"; suitabilityScore = 81; emoji = "🌽"; reason = "Maize suits red soil's well-drained structure and warm Kharif climate."; practices = ["Sow at 60×20 cm spacing", "Apply 120 kg N per hectare in splits", "Harvest when grain moisture is below 20%"] },
          { cropName = "Groundnut"; suitabilityScore = 74; emoji = "🥜"; reason = "Red sandy-loam soil is ideal for groundnut pod development."; practices = ["Treat seed with Trichoderma viride", "Apply gypsum 250 kg/ha at pegging", "Irrigate at peg formation and pod filling"] }
        ];
      };
      case ("Red|Rabi") {
        [
          { cropName = "Wheat"; suitabilityScore = 85; emoji = "🌾"; reason = "Red soil with irrigation support gives good wheat yields in cooler Rabi."; practices = ["Choose short-duration variety", "Apply 100 kg N + 50 kg P at sowing", "Give 4-5 irrigations from crown root stage"] },
          { cropName = "Lentil"; suitabilityScore = 79; emoji = "🫘"; reason = "Lentil's nitrogen fixation enriches red soil while providing Rabi harvest."; practices = ["Inoculate seed with Rhizobium", "Avoid waterlogging in flat fields", "Harvest when lower pods turn straw-yellow"] },
          { cropName = "Mustard"; suitabilityScore = 72; emoji = "🌼"; reason = "Mustard adapts well to red soil's moderate fertility in Rabi season."; practices = ["Thin to one plant per 15 cm", "Apply sulphur 20 kg/ha for oil quality", "Spray water during siliqua filling"] }
        ];
      };
      case ("Loamy|Kharif") {
        [
          { cropName = "Rice"; suitabilityScore = 91; emoji = "🌾"; reason = "Loamy soil's balanced texture and water retention is perfect for paddy."; practices = ["Prepare well-puddled field before transplanting", "Apply 100 kg N/ha in 3 splits", "Drain field 2 weeks before harvest"] },
          { cropName = "Sugarcane"; suitabilityScore = 84; emoji = "🎋"; reason = "Deep loamy soil supports sugarcane's long growing season and high biomass."; practices = ["Plant sets at 30-40 cm spacing in furrows", "Apply 250 kg N/ha through the season", "Earth up at 60 and 90 days"] },
          { cropName = "Jute"; suitabilityScore = 76; emoji = "🌿"; reason = "Loamy alluvial soil with Kharif rainfall suits jute fibre production."; practices = ["Broadcast sow 5 kg seed/ha", "Thin to 7-10 cm spacing at 3-leaf stage", "Ret fibres in clean flowing water"] }
        ];
      };
      case ("Loamy|Rabi") {
        [
          { cropName = "Wheat"; suitabilityScore = 93; emoji = "🌾"; reason = "Loamy soil is the ideal medium for high-yield wheat in Rabi season."; practices = ["Use HD-2967 or WH-711 variety", "Apply 150 kg N in 3 equal splits", "Irrigate 6 times from crown root to grain fill"] },
          { cropName = "Barley"; suitabilityScore = 87; emoji = "🌾"; reason = "Barley tolerates loamy soil salinity well and needs less water than wheat."; practices = ["Sow at 22.5 cm rows, 100 kg/ha seed rate", "Apply 60 kg N + 30 kg P at sowing", "Single irrigation at tillering is sufficient"] },
          { cropName = "Pea"; suitabilityScore = 80; emoji = "🫛"; reason = "Loamy soil's aeration and drainage support pea pod development in cool Rabi."; practices = ["Treat seed with Rhizobium culture", "Sow at 30 cm rows with 10 cm plant spacing", "Harvest green pods at 70-75 days for market"] }
        ];
      };
      case ("Sandy|Kharif") {
        [
          { cropName = "Millet"; suitabilityScore = 87; emoji = "🌾"; reason = "Pearl millet is highly drought-tolerant and thrives in sandy soil's warmth."; practices = ["Sow 5 kg seed/ha at 45×15 cm spacing", "Apply 40 kg N/ha at thinning", "Harvest when 80% panicles are ripe"] },
          { cropName = "Groundnut"; suitabilityScore = 79; emoji = "🥜"; reason = "Sandy soil's drainage prevents groundnut pod rot during Kharif rains."; practices = ["Apply Gypsum 250 kg/ha at pegging stage", "Do 2-3 inter-cultivations early", "Harvest 130-140 days after sowing"] },
          { cropName = "Sorghum"; suitabilityScore = 71; emoji = "🌾"; reason = "Sorghum's drought tolerance suits low water-holding sandy soils in Kharif."; practices = ["Thin to 15 cm within-row spacing", "Apply 40 kg N at knee-high stage", "Protect from shoot fly with seed treatment"] }
        ];
      };
      case ("Sandy|Rabi") {
        [
          { cropName = "Mustard"; suitabilityScore = 84; emoji = "🌼"; reason = "Mustard's deep taproot efficiently extracts nutrients from sandy soil."; practices = ["Apply 20 kg sulphur/ha for oil content", "Sow mid-October for best yield", "One protective irrigation at flowering"] },
          { cropName = "Barley"; suitabilityScore = 78; emoji = "🌾"; reason = "Barley's salt and drought tolerance makes it ideal for sandy Rabi conditions."; practices = ["Choose 6-row barley for higher yield", "Apply 60 kg N/ha at sowing", "Irrigate once at tillering stage"] },
          { cropName = "Chickpea"; suitabilityScore = 69; emoji = "🫘"; reason = "Chickpea's nitrogen fixation helps improve sandy soil fertility over time."; practices = ["Use desi variety suited to low-fertility soils", "Avoid excess irrigation — one deep watering", "Spray boron 0.2% at flowering for pod set"] }
        ];
      };
      case _ {
        // Fallback: generic recommendations
        [
          { cropName = "Wheat"; suitabilityScore = 70; emoji = "🌾"; reason = "Wheat is a versatile crop suited to a wide range of soil and season conditions."; practices = ["Apply balanced NPK fertilizer", "Irrigate at critical growth stages", "Monitor for rust and aphid pests"] },
          { cropName = "Millet"; suitabilityScore = 65; emoji = "🌾"; reason = "Millet is highly adaptable and requires minimal inputs."; practices = ["Sow at recommended spacing", "Minimal irrigation needed", "Harvest when grains are hard"] }
        ];
      };
    };
  };

  public func saveHistory(
    history : CropHistory,
    _counter : Counter,
    params : CropTypes.CropParams,
    results : [CropTypes.CropRecommendation],
    timestamp : Common.Timestamp
  ) : () {
    let cropNames = results.map(func(r) { r.cropName });
    let record : CropTypes.CropHistoryRecord = {
      id = history.size();
      soilType = params.soilType;
      season = params.season;
      crops = cropNames;
      timestamp;
    };
    history.add(record);
    // getCropHistory returns the most recent 20 via sliceToArray
  };

  public func getCropHistory(history : CropHistory) : [CropTypes.CropHistoryRecord] {
    let size = history.size();
    let start : Int = if (size > 20) { size - 20 } else { 0 };
    history.sliceToArray(start, size);
  };
};
