import type { IncomingMessage } from "http";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { THEME_CONFIGS } from "@/lib/theme/constants/config";
import * as themeSelect from "@/lib/theme/utils/themeSelect";
import { buildInternalOriginFromRequest, fetchRandomThemeFromThemeApi } from "./store.utils";

const makeReq = (headers: IncomingMessage["headers"]): IncomingMessage =>
  ({ headers }) as IncomingMessage;

const hdr = {
  forwardedProto: "x-forwarded-proto",
  forwardedHost: "x-forwarded-host",
  host: "host"
} as const;

const localHost = "localhost:3000";
const originHttpLocal = `http://${localHost}`;

const forwardedProtoList = "https, http";
const forwardedHostList = "app.example.com, other.example.com";
const forwardedHostFirst = "app.example.com";
const originHttpsApp = `https://${forwardedHostFirst}`;
const hostIgnoredInternal = "ignored.internal";

const loopbackHost = "127.0.0.1:3000";
const hostCommaSuffix = "proxy";
const hostWithComma = `${loopbackHost}, ${hostCommaSuffix}`;
const originHttpLoopback = `http://${loopbackHost}`;

const protoHttps = "https";
const cdnHost = "cdn.example.com";
const originHttpsCdn = `https://${cdnHost}`;

const fetchHttpErrorStatus = 500;
const invalidJsonBody = { invalid: true } as const;
const fetchNetworkErrorMessage = "network";

describe("buildInternalOriginFromRequest", () => {
  it("returns null when host and forwarded host are missing", () => {
    expect(buildInternalOriginFromRequest(makeReq({}))).toBeNull();
  });

  it("builds origin from host only with default http proto", () => {
    expect(buildInternalOriginFromRequest(makeReq({ [hdr.host]: localHost }))).toBe(originHttpLocal);
  });

  it("uses first x-forwarded-proto and x-forwarded-host when present", () => {
    expect(
      buildInternalOriginFromRequest(
        makeReq({
          [hdr.forwardedProto]: forwardedProtoList,
          [hdr.forwardedHost]: forwardedHostList,
          [hdr.host]: hostIgnoredInternal
        })
      )
    ).toBe(originHttpsApp);
  });

  it("trims comma-separated host header", () => {
    expect(buildInternalOriginFromRequest(makeReq({ [hdr.host]: hostWithComma }))).toBe(
      originHttpLoopback
    );
  });

  it("handles array header values", () => {
    expect(
      buildInternalOriginFromRequest(
        makeReq({
          [hdr.forwardedProto]: [protoHttps],
          [hdr.forwardedHost]: [cdnHost]
        })
      )
    ).toBe(originHttpsCdn);
  });
});

describe("fetchRandomThemeFromThemeApi", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.spyOn(themeSelect, "getRandomTheme").mockReturnValue(THEME_CONFIGS[0]);
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    fetchMock.mockReset();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  const reqWithLocalHost = makeReq({ [hdr.host]: localHost });

  it("returns getRandomTheme when origin cannot be derived", async () => {
    const result = await fetchRandomThemeFromThemeApi(makeReq({}));
    expect(result).toEqual(THEME_CONFIGS[0]);
    expect(themeSelect.getRandomTheme).toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns JSON theme when fetch succeeds with valid ThemeConfig", async () => {
    const theme = THEME_CONFIGS[1];
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => theme
    });

    const result = await fetchRandomThemeFromThemeApi(reqWithLocalHost);
    expect(result).toEqual(theme);
    expect(themeSelect.getRandomTheme).not.toHaveBeenCalled();
  });

  it("returns getRandomTheme when response is not ok", async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: fetchHttpErrorStatus,
      json: async () => ({})
    });

    const result = await fetchRandomThemeFromThemeApi(reqWithLocalHost);
    expect(result).toEqual(THEME_CONFIGS[0]);
    expect(themeSelect.getRandomTheme).toHaveBeenCalled();
  });

  it("returns getRandomTheme when JSON fails isThemeConfig check", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => invalidJsonBody
    });

    const result = await fetchRandomThemeFromThemeApi(reqWithLocalHost);
    expect(result).toEqual(THEME_CONFIGS[0]);
    expect(themeSelect.getRandomTheme).toHaveBeenCalled();
  });

  it("returns getRandomTheme when fetch throws", async () => {
    fetchMock.mockRejectedValue(new Error(fetchNetworkErrorMessage));

    const result = await fetchRandomThemeFromThemeApi(reqWithLocalHost);
    expect(result).toEqual(THEME_CONFIGS[0]);
    expect(themeSelect.getRandomTheme).toHaveBeenCalled();
  });
});
