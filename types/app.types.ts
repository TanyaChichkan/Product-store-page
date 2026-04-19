import type { AppProps } from "next/app";

export type ThemeablePageProps = {
  themeId?: string;
};

export type CustomAppProps = AppProps & {
  cookieHeader?: string | null;
};
