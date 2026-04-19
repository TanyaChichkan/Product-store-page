import { describe, expect, it } from "vitest";
import { THEME_CONFIGS } from "@/lib/theme/constants/config";
import {
  ACTIVE_THEME_COOKIE_MAX_AGE_SECONDS,
  ACTIVE_THEME_COOKIE_NAME
} from "@/lib/theme/constants/themeCookie";
import { buildActiveThemeSetCookieValue, getThemeConfigFromCookieHeader } from "./themeCookie";

describe("themeCookie.utils", () => {
  it("getThemeConfigFromCookieHeader resolves known theme id", () => {
    const cookie = `foo=bar; ${ACTIVE_THEME_COOKIE_NAME}=${THEME_CONFIGS[1].id}; x=1`;
    expect(getThemeConfigFromCookieHeader(cookie)).toEqual(THEME_CONFIGS[1]);
  });

  it("getThemeConfigFromCookieHeader returns null for unknown id", () => {
    const cookie = `${ACTIVE_THEME_COOKIE_NAME}=unknown-theme`;
    expect(getThemeConfigFromCookieHeader(cookie)).toBeNull();
  });

  it("getThemeConfigFromCookieHeader decodes encoded theme id", () => {
    const id = encodeURIComponent(THEME_CONFIGS[0].id);
    const cookie = `${ACTIVE_THEME_COOKIE_NAME}=${id}`;
    expect(getThemeConfigFromCookieHeader(cookie)).toEqual(THEME_CONFIGS[0]);
  });

  it("buildActiveThemeSetCookieValue encodes id and sets Path, Max-Age, SameSite", () => {
    const themeId = "classic-blue";
    const value = buildActiveThemeSetCookieValue(themeId);
    expect(value).toBe(
      `${ACTIVE_THEME_COOKIE_NAME}=${encodeURIComponent(themeId)}; Path=/; Max-Age=${ACTIVE_THEME_COOKIE_MAX_AGE_SECONDS}; SameSite=Lax`
    );
  });
});
