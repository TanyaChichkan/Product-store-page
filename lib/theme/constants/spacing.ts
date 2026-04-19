import { THEME_TEMPLATE } from "@/lib/theme/constants/index";
import type { StoreLayoutVariant, ThemeStoreLayoutCssValues } from "@/lib/theme/types/themeCssTypes";

export const THEME_STORE_LAYOUT_BY_CONFIG = {
  [THEME_TEMPLATE.MODERN_EMERALD]: {
    "--store-main-gap": "var(--space-20)",
    "--store-grid-gap": "var(--space-8)",
    "--store-page-padding-x": "var(--space-6)",
    "--store-page-padding-x-sm": "var(--space-12)",
    "--store-page-padding-y": "var(--space-16)",
    "--store-page-padding-y-sm": "var(--space-24)"
  },
  [THEME_TEMPLATE.CLASSIC_BLUE]: {
    "--store-main-gap": "var(--space-12)",
    "--store-grid-gap": "var(--space-10)",
    "--store-page-padding-x": "var(--space-6)",
    "--store-page-padding-x-sm": "var(--space-6)",
    "--store-page-padding-y": "var(--space-10)",
    "--store-page-padding-y-sm": "var(--space-10)"
  }
} satisfies Record<StoreLayoutVariant, ThemeStoreLayoutCssValues>;
