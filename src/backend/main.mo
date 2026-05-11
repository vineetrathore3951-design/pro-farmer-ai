import List "mo:core/List";
import DiseaseLib "lib/disease";
import CropLib "lib/crop";
import ProfileLib "lib/profile";
import DiseaseApi "mixins/disease-api";
import CropApi "mixins/crop-api";
import ProfileApi "mixins/profile-api";

actor {
  let scanHistory : DiseaseLib.ScanHistory = List.empty();
  let scanCounter : DiseaseLib.Counter = { var value = 0 };
  let cropHistory : CropLib.CropHistory = List.empty();
  let cropCounter : CropLib.Counter = { var value = 0 };
  let profileState : ProfileLib.ProfileState = { var profile = null };

  include DiseaseApi(scanHistory, scanCounter);
  include CropApi(cropHistory, cropCounter);
  include ProfileApi(profileState);
};

