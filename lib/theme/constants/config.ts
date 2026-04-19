import { CLASSIC_BLUE_COLORS,  MODERN_EMERALD_COLORS } from "@/lib/theme/constants/colors";
import { THEME_TEMPLATE, THEME_IDS,THEME_NAMES } from "@/lib/theme/constants/index";
import type { ThemeConfig } from "@/lib/theme/types/themeCssTypes";

export const THEME_CONFIGS: readonly ThemeConfig[] = [
  {
    id: THEME_IDS[THEME_TEMPLATE.CLASSIC_BLUE],
    layout: THEME_TEMPLATE.CLASSIC_BLUE,
    colors: { ...CLASSIC_BLUE_COLORS },
    name: THEME_NAMES[THEME_TEMPLATE.CLASSIC_BLUE],
  },
  {
    id: THEME_IDS[THEME_TEMPLATE.MODERN_EMERALD],
    layout: THEME_TEMPLATE.MODERN_EMERALD,
    colors: { ...MODERN_EMERALD_COLORS },
    name: THEME_NAMES[THEME_TEMPLATE.MODERN_EMERALD],
  }
] as const;
