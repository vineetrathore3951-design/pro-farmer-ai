import ProfileTypes "../types/profile";

module {
  public type ProfileState = { var profile : ?ProfileTypes.FarmerProfile };

  public func saveProfile(state : ProfileState, profile : ProfileTypes.FarmerProfile) : () {
    state.profile := ?profile;
  };

  public func getProfile(state : ProfileState) : ?ProfileTypes.FarmerProfile {
    state.profile;
  };
};
