import { THEME_CONFIGS } from "@/lib/theme/constants/config";
import { THEME_STORE_UI_BY_CONFIG } from "@/lib/theme/constants/themeUI";
import type { ThemeConfig } from "@/lib/theme/types/themeCssTypes";
import type { ThemeStoreUi } from "@/lib/theme/types/themeUi";

export const getRandomTheme = (): ThemeConfig =>
  THEME_CONFIGS[Math.floor(Math.random() * THEME_CONFIGS.length)] ?? THEME_CONFIGS[0];

export const getThemeStoreUi = (theme: ThemeConfig): ThemeStoreUi => THEME_STORE_UI_BY_CONFIG[theme.layout];

