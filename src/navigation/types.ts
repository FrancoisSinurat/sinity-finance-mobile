import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type AppDrawerParamList = {
  Dashboard: undefined;
  Pemasukkan: undefined;
  Pengeluaran: undefined;
  Budget: undefined;
  Goals: undefined;
  Accounts: undefined;
  Reports: undefined;
  Catering: undefined;
  Settings: undefined;
  Profile: undefined;
  Assistant: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  App: NavigatorScreenParams<AppDrawerParamList>;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
