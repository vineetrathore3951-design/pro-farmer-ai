import ProfileTypes "../types/profile";
import ProfileLib "../lib/profile";

mixin (profileState : ProfileLib.ProfileState) {
  public func saveProfile(profile : ProfileTypes.FarmerProfile) : async () {
    ProfileLib.saveProfile(profileState, profile);
  };

  public query func getProfile() : async ?ProfileTypes.FarmerProfile {
    ProfileLib.getProfile(profileState);
  };
};
