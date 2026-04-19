import { describe, expect, it } from "vitest";
import { ACTIVE_THEME_COOKIE_NAME } from "@/lib/theme/constants/themeCookie";
import { THEME_NAMES, THEME_TEMPLATE } from "@/lib/theme/constants/index";
import { THEME_CONFIGS } from "../constants/config";
import type { ThemeConfig } from "../types/themeCssTypes";
import { getAppTheme, isThemeConfig } from "./themePageProps";

const [defaultTheme, modernEmerald] = THEME_CONFIGS;

const cookieHeaderForThemeId = (themeId: string): string =>
  `${ACTIVE_THEME_COOKIE_NAME}=${encodeURIComponent(themeId)}`;

describe("getAppTheme", () => {
  it("resolves theme from page themeId via THEME_CONFIGS", () => {
    expect(getAppTheme({ themeId: modernEmerald.id }, null)).toEqual(modernEmerald);
  });

  it("prefers page themeId over the cookie", () => {
    const cookie = cookieHeaderForThemeId(defaultTheme.id);
    expect(getAppTheme({ themeId: modernEmerald.id }, cookie)).toEqual(modernEmerald);
  });

  it("uses the cookie when page props have no themeId", () => {
    expect(getAppTheme({}, cookieHeaderForThemeId(modernEmerald.id))).toEqual(modernEmerald);
  });

  it("ignores unknown themeId and falls back to cookie", () => {
    const cookie = cookieHeaderForThemeId(modernEmerald.id);
    expect(getAppTheme({ themeId: "not-a-real-theme" }, cookie)).toEqual(modernEmerald);
  });

  it("returns default theme when themeId is unknown and cookie is missing", () => {
    expect(getAppTheme({ themeId: "not-a-real-theme" }, null)).toEqual(defaultTheme);
  });
});

describe("isThemeConfig", () => {
  it.each<[string, ThemeConfig | null | undefined]>([
    ["null", null],
    ["undefined", undefined]
  ])("returns false for %s", (_, value) => {
    expect(isThemeConfig(value)).toBe(false);
  });

  it("returns false when colors are missing or incomplete", () => {
    expect(
      isThemeConfig({
        id: defaultTheme.id,
        name: defaultTheme.name,
        layout: THEME_TEMPLATE.CLASSIC_BLUE,
        colors: {} as ThemeConfig["colors"]
      })
    ).toBe(false);

    expect(
      isThemeConfig({
        id: "orphan-id",
        name: THEME_NAMES[THEME_TEMPLATE.CLASSIC_BLUE],
        layout: THEME_TEMPLATE.CLASSIC_BLUE,
        colors: {} as ThemeConfig["colors"]
      })
    ).toBe(false);
  });

  it("returns true for a full ThemeConfig from THEME_CONFIGS", () => {
    expect(isThemeConfig(defaultTheme)).toBe(true);
  });
});
