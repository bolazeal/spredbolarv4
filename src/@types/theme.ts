import { ColorValue } from "react-native";

export type ThemeVariables = {
  primary: ColorValue;
  background: ColorValue;
  surface: ColorValue;
  text: ColorValue;
  textSecondary: ColorValue;
  textMuted: ColorValue;
  error: ColorValue;
  success: ColorValue;
  warning: ColorValue;
  info: ColorValue;
  disabled: ColorValue;
  border: ColorValue;
  card: ColorValue;
  notification: ColorValue;
  successBackground: ColorValue;
  errorBackground: ColorValue;
  warningBackground: ColorValue;
  infoBackground: ColorValue;
  white: ColorValue;
  black: ColorValue;
  transparent: ColorValue;
  gray100: ColorValue;
  gray300: ColorValue;
  gray500: ColorValue;
  gray700: ColorValue;
  gray900: ColorValue;
  primary500: ColorValue;
  primary700: ColorValue;
  primary900: ColorValue;
  circleButtonColor: ColorValue;
  placeholder: ColorValue;
};

export type ThemeNavigationColors = {
  primary: ColorValue;
  background: ColorValue;
  card: ColorValue;
  text: ColorValue;
  border: ColorValue;
  notification: ColorValue;
};

export type CommonParams = {
  colors: ThemeVariables;
  navigation: any;
};

export type Gutters = {
  [key: string]: number;
};
