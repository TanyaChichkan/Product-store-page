import { THEME_TEMPLATE } from "@/lib/theme/constants/index";
import { THEME_CONFIGS } from "../constants/config";
import type { StoreLayoutVariant, ThemeColors, ThemeConfig } from "../types/themeCssTypes";
import { getThemeConfigFromCookieHeader } from "./themeCookie";
import type { ThemeablePageProps } from "@/types/app.types";

const getThemeConfigById = (themeId: string): ThemeConfig | undefined =>
  THEME_CONFIGS.find((config) => config.id === themeId);

const THEME_COLOR_KEYS = Object.keys(THEME_CONFIGS[0].colors) as (keyof ThemeColors)[];

const isStoreLayoutVariant = (value: StoreLayoutVariant) =>
  value === THEME_TEMPLATE.CLASSIC_BLUE || value === THEME_TEMPLATE.MODERN_EMERALD;

const isThemeColors = (value: ThemeColors | null): boolean =>
  !!value && THEME_COLOR_KEYS.every((key) => typeof value[key] === "string");

export const isThemeConfig = (value: ThemeConfig | null | undefined): boolean =>
  !!value && isStoreLayoutVariant(value.layout) && isThemeColors(value.colors);

export const getAppTheme = (
  pageProps: ThemeablePageProps | null | undefined,
  cookieHeader: string | null | undefined
): ThemeConfig => {
  const themeIdFromPage = pageProps?.themeId;

  if (typeof themeIdFromPage === "string" && !!themeIdFromPage) {
    const fromCatalog = getThemeConfigById(themeIdFromPage);
    if (fromCatalog) {
      return fromCatalog;
    }
  }

  return getThemeConfigFromCookieHeader(cookieHeader) ?? THEME_CONFIGS[0];
};
