export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
};

export type ClientStackParamList = {
  Home: undefined;
  Tokens: undefined;
  History: undefined;
  Receipt: { tripId: string };
};

export type DriverStackParamList = {
  Dashboard: undefined;
  Rides: undefined;
  History: undefined;
  Tokens: undefined;
  Profile: undefined;
};
