import { createContext, useContext } from "react";
import { THEME_CONFIGS } from "@/lib/theme/constants/config";
import type { ThemeConfig } from "@/lib/theme/types/themeCssTypes";

export const AppThemeContext = createContext<ThemeConfig>(THEME_CONFIGS[0]);

export const useAppTheme = (): ThemeConfig => useContext(AppThemeContext);
