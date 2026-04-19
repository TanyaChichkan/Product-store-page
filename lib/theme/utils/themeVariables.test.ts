import { describe, expect, it } from "vitest";
import { THEME_TEMPLATE } from "@/lib/theme/constants/index";
import { THEME_CONFIGS } from "@/lib/theme/constants/config";
import { generateThemeVars, getThemeFontVariableClassNames } from "./themeVariables";

type ThemeVarMap = Record<string, string | number | undefined>;

const mockFonts = {
  plusJakartaSans: "__plus__",
  spaceGrotesk: "__space__",
  workSans: "__work__"
};

describe("generateThemeVars", () => {
  it("maps theme colors and layout tokens to CSS custom properties", () => {
    const theme = THEME_CONFIGS[0];
    const vars = generateThemeVars(theme) as ThemeVarMap;
    expect(vars["--primary-color"]).toBe(theme.colors.primary);
    expect(vars["--card-bg-color"]).toBe(theme.colors.cardBg);
    expect(typeof vars["--font-display"]).toBe("string");
  });

  it("strips unsafe characters from variable values", () => {
    const theme = {
      ...THEME_CONFIGS[0],
      colors: {
        ...THEME_CONFIGS[0].colors,
        primary: "red;\ninject:bad"
      }
    };
    const vars = generateThemeVars(theme) as ThemeVarMap;
    expect(vars["--primary-color"]).not.toContain(";");
    expect(vars["--primary-color"]).not.toContain("\n");
  });
});

describe("getThemeFontVariableClassNames", () => {
  it("returns plusJakartaSans for modern emerald layout", () => {
    const theme = THEME_CONFIGS.find((c) => c.layout === THEME_TEMPLATE.MODERN_EMERALD);
    expect(theme).toBeDefined();
    expect(getThemeFontVariableClassNames(theme!, mockFonts)).toBe(mockFonts.plusJakartaSans);
  });

  it("concatenates spaceGrotesk and workSans for classic blue layout", () => {
    const theme = THEME_CONFIGS.find((c) => c.layout === THEME_TEMPLATE.CLASSIC_BLUE);
    expect(theme).toBeDefined();
    expect(getThemeFontVariableClassNames(theme!, mockFonts)).toBe(
      `${mockFonts.spaceGrotesk} ${mockFonts.workSans}`
    );
  });
});
