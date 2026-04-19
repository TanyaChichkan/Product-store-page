import { THEME_CONFIGS } from "@/lib/theme/constants/config";
import type { ThemeConfig } from "@/lib/theme/types/themeCssTypes";
import { ACTIVE_THEME_COOKIE_MAX_AGE_SECONDS, ACTIVE_THEME_COOKIE_NAME } from "../constants/themeCookie";

export const getThemeConfigFromCookieHeader = (
  cookieHeader: string | null | undefined
): ThemeConfig | null => {
  if (!cookieHeader) {
    return null;
  }

  for (const segment of cookieHeader.split(";")) {
    const trimmed = segment.trim();
    const equalsIndex = trimmed.indexOf("=");
    if (equalsIndex === -1) {
      continue;
    }

    if (trimmed.slice(0, equalsIndex).trim() !== ACTIVE_THEME_COOKIE_NAME) {
      continue;
    }

    const rawValue = trimmed.slice(equalsIndex + 1).trim();
    if (!rawValue) {
      continue;
    }

    let themeId: string;
    try {
      themeId = decodeURIComponent(rawValue);
    } catch {
      continue;
    }

    const match = THEME_CONFIGS.find((config) => config.id === themeId);
    if (match) {
      return match;
    }
  }

  return null;
};

export const buildActiveThemeSetCookieValue = (themeId: string): string =>
  `${ACTIVE_THEME_COOKIE_NAME}=${encodeURIComponent(themeId)}; Path=/; Max-Age=${ACTIVE_THEME_COOKIE_MAX_AGE_SECONDS}; SameSite=Lax`;
