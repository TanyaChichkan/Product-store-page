import { describe, expect, it, vi } from "vitest";
import { THEME_TEMPLATE } from "@/lib/theme/constants/index";
import { THEME_CONFIGS } from "@/lib/theme/constants/config";
import { THEME_STORE_UI_BY_CONFIG } from "@/lib/theme/constants/themeUI";
import { getRandomTheme, getThemeStoreUi } from "./themeSelect";

describe("getRandomTheme", () => {
  it("returns a theme from THEME_CONFIGS for bounded random values", () => {
    const randomSpy = vi.spyOn(Math, "random");

    randomSpy.mockReturnValue(0);
    expect(getRandomTheme()).toBe(THEME_CONFIGS[0]);

    randomSpy.mockReturnValue(0.999);
    expect(getRandomTheme()).toBe(THEME_CONFIGS[1]);

    randomSpy.mockRestore();
  });
});

describe("getThemeStoreUi", () => {
  it("returns layout UI for classic blue", () => {
    const theme = THEME_CONFIGS.find((c) => c.layout === THEME_TEMPLATE.CLASSIC_BLUE);
    expect(theme).toBeDefined();
    expect(getThemeStoreUi(theme!)).toEqual(THEME_STORE_UI_BY_CONFIG[THEME_TEMPLATE.CLASSIC_BLUE]);
  });

  it("returns layout UI for modern emerald", () => {
    const theme = THEME_CONFIGS.find((c) => c.layout === THEME_TEMPLATE.MODERN_EMERALD);
    expect(theme).toBeDefined();
    expect(getThemeStoreUi(theme!)).toEqual(THEME_STORE_UI_BY_CONFIG[THEME_TEMPLATE.MODERN_EMERALD]);
  });
});
