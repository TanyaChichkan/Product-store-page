import type { ThemeTemplateName, THEME_NAMES } from "@/lib/theme/constants";

export type StoreLayoutVariant = ThemeTemplateName;

export type ThemeName = (typeof THEME_NAMES)[keyof typeof THEME_NAMES];

export type ThemeColors = {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  mutedText: string;
  border: string;
  buttonText: string;
  headerBg: string;
  cardImageBg: string;
  cardImageOverlay: string;
  cardBg: string;
};

export type ThemeConfig = {
  id: string;
  layout: StoreLayoutVariant;
  colors: ThemeColors;
  name: ThemeName;
};

export type CssThemeVariables = {
  "--primary-color": string;
  "--secondary-color": string;
  "--accent-color": string;
  "--background-color": string;
  "--surface-color": string;
  "--text-color": string;
  "--muted-text-color": string;
  "--border-color": string;
  "--button-text-color": string;
  "--header-bg-color": string;
  "--card-image-bg-color": string;
  "--card-image-overlay-color": string;
  "--card-bg-color": string;
  "--font-display": string;
  "--font-body": string;
  "--store-main-gap": string;
  "--store-grid-gap": string;
  "--store-page-padding-x": string;
  "--store-page-padding-x-sm": string;
  "--store-page-padding-y": string;
  "--store-page-padding-y-sm": string;
};

export type ThemeStoreLayoutCssValues = Pick<
  CssThemeVariables,
  | "--store-main-gap"
  | "--store-grid-gap"
  | "--store-page-padding-x"
  | "--store-page-padding-x-sm"
  | "--store-page-padding-y"
  | "--store-page-padding-y-sm"
>;

export type ThemeFontStackTokens = Pick<CssThemeVariables, "--font-display" | "--font-body">;

export type NextFontVariableClassNames = {
  plusJakartaSans: string;
  spaceGrotesk: string;
  workSans: string;
};

