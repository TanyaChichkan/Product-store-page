import type { IncomingMessage } from "http";
import { isThemeConfig } from "@/lib/theme/utils/themePageProps";
import type { ThemeConfig } from "@/lib/theme/types/themeCssTypes";
import { getRandomTheme } from "@/lib/theme/utils/themeSelect";

export const buildInternalOriginFromRequest = (req: IncomingMessage): string | null => {
  const rawProto = req.headers["x-forwarded-proto"];
  const proto =
    (Array.isArray(rawProto) ? rawProto[0] : rawProto)?.split(",")[0]?.trim() ?? "http";

  const rawForwardedHost = req.headers["x-forwarded-host"];
  const forwardedHost = Array.isArray(rawForwardedHost) ? rawForwardedHost[0] : rawForwardedHost;
  const host =
    forwardedHost?.split(",")[0]?.trim() ?? req.headers.host?.split(",")[0]?.trim() ?? null;

  if (!host) {
    return null;
  }

  return `${proto}://${host}`;
};

export const fetchRandomThemeFromThemeApi = async (req: IncomingMessage): Promise<ThemeConfig> => {
  const origin = buildInternalOriginFromRequest(req);
  if (!origin) {
    return getRandomTheme();
  }

  try {
    const res = await fetch(`${origin}/api/theme`, {
      headers: { Accept: "application/json" },
      cache: "no-store"
    });

    if (!res.ok) {
      return getRandomTheme();
    }

    const themeConfig: ThemeConfig = await res.json();
    if (!isThemeConfig(themeConfig)) {
      return getRandomTheme();
    }
    return themeConfig;
  } catch {
    return getRandomTheme();
  }
};
