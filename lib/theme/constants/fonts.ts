import { THEME_TEMPLATE } from "@/lib/theme/constants/index";
import type { StoreLayoutVariant } from "@/lib/theme/types/themeCssTypes";
import type { ThemeFontStackTokens } from "@/lib/theme/types/themeCssTypes";

export const FONT_FALLBACK_STACK = "ui-sans-serif,system-ui,sans-serif";

export const THEME_FONT_STACK_BY_LAYOUT: Record<StoreLayoutVariant, ThemeFontStackTokens> = {
  [THEME_TEMPLATE.MODERN_EMERALD]: {
    "--font-display": `var(--font-plus-jakarta),${FONT_FALLBACK_STACK}`,
    "--font-body": `var(--font-plus-jakarta),${FONT_FALLBACK_STACK}`
  },
  [THEME_TEMPLATE.CLASSIC_BLUE]: {
    "--font-display": `var(--font-space-grotesk),${FONT_FALLBACK_STACK}`,
    "--font-body": `var(--font-work-sans),${FONT_FALLBACK_STACK}`
  }
};
