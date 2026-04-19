/** Canonical template ids for store themes — use these instead of string literals. */
export const THEME_TEMPLATE = {
  CLASSIC_BLUE: "classicBlue",
  MODERN_EMERALD: "modernEmerald"
} as const;

export const THEME_NAMES = {
  [THEME_TEMPLATE.CLASSIC_BLUE]: "Urban Essentials",
  [THEME_TEMPLATE.MODERN_EMERALD]: "New Arrivals"
  } as const;

export const THEME_IDS = {
    [THEME_TEMPLATE.CLASSIC_BLUE]: "classic-blue",
    [THEME_TEMPLATE.MODERN_EMERALD]: "modern-emerald"
  } as const;

export type ThemeTemplateName = (typeof THEME_TEMPLATE)[keyof typeof THEME_TEMPLATE];

export const THEME_HEADER = "x-psp-theme";

export const THEME_DOM_ATTRIBUTE = "data-theme" as const;
