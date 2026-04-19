import type { CSSProperties } from "react";
import { THEME_STORE_LAYOUT_BY_CONFIG } from "@/lib/theme/constants/spacing";
import type { CssThemeVariables, NextFontVariableClassNames, ThemeConfig } from "@/lib/theme/types/themeCssTypes";
import { THEME_FONT_STACK_BY_LAYOUT } from "../constants/fonts";
import { THEME_TEMPLATE } from "../constants";

const sanitizeCssCustomPropertyValue = (value: string): string =>
  value.replace(/[\r\n<>;\\{}]/g, "").trim();

export const generateThemeVars = (theme: ThemeConfig): CSSProperties => {
  const vars: CssThemeVariables = {
    ...THEME_FONT_STACK_BY_LAYOUT[theme.layout],
    ...THEME_STORE_LAYOUT_BY_CONFIG[theme.layout],
    "--primary-color": theme.colors.primary,
    "--secondary-color": theme.colors.secondary,
    "--accent-color": theme.colors.accent,
    "--background-color": theme.colors.background,
    "--surface-color": theme.colors.surface,
    "--text-color": theme.colors.text,
    "--muted-text-color": theme.colors.mutedText,
    "--border-color": theme.colors.border,
    "--button-text-color": theme.colors.buttonText,
    "--header-bg-color": theme.colors.headerBg,
    "--card-image-bg-color": theme.colors.cardImageBg,
    "--card-image-overlay-color": theme.colors.cardImageOverlay,
    "--card-bg-color": theme.colors.cardBg
  };

  return Object.fromEntries(
    Object.entries(vars).map(([key, value]) => [key, sanitizeCssCustomPropertyValue(value)])
  ) as CSSProperties;
};

export const getThemeFontVariableClassNames = (
  theme: ThemeConfig,
  { plusJakartaSans, spaceGrotesk, workSans }: NextFontVariableClassNames
): string =>
  theme.layout === THEME_TEMPLATE.MODERN_EMERALD ? plusJakartaSans : `${spaceGrotesk} ${workSans}`.trim();

