import { AppLayout } from "@/components/layout/AppLayout";
import { AppThemeContext } from "@/lib/theme/context/AppThemeContext";
import { getAppTheme } from "@/lib/theme/utils/themePageProps";
import NextApp from "next/app";
import type { AppContext } from "next/app"; 
import type { CustomAppProps, ThemeablePageProps } from "@/types/app.types";
import { generateThemeVars, getThemeFontVariableClassNames } from "@/lib/theme/utils/themeVariables";

import "../styles/globals.css";
 
const CustomApp = ({ Component, pageProps, cookieHeader }: CustomAppProps) => {
  const theme = getAppTheme(
    pageProps as ThemeablePageProps | null | undefined,
    cookieHeader ?? null
  );

  const fontVariableClassNames = getThemeFontVariableClassNames(theme, {
    plusJakartaSans: "--font-plus-jakarta",
    spaceGrotesk: "--font-space-grotesk",
    workSans: "--font-work-sans"
  });
  
  return (
    <AppThemeContext.Provider value={theme}>
      <div
        data-theme={theme.id}
        className={`${fontVariableClassNames} flex min-h-screen w-full flex-col bg-background text-foreground`}
        style={generateThemeVars(theme)}
      >
        <AppLayout>
          <Component {...pageProps} />
        </AppLayout>
      </div>
    </AppThemeContext.Provider>
  );
};

CustomApp.getInitialProps = async (appContext: AppContext) => {
  const appProps = await NextApp.getInitialProps(appContext);
  const req = appContext.ctx.req;
  const cookieHeader =
    typeof window === "undefined"
      ? (req && "headers" in req ? (req.headers.cookie ?? null) : null)
      : typeof document !== "undefined"
        ? document.cookie || null
        : null;

  return { ...appProps, cookieHeader };
};

export default CustomApp;
