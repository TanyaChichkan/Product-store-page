import { THEME_TEMPLATE } from "@/lib/theme/constants/index";
import { useAppTheme } from "@/lib/theme/context/AppThemeContext";
import Head from "next/head";
import type { NextPage } from "next";

const NotFoundPage: NextPage = () => {
  const theme = useAppTheme();
  const bodyFont = theme.layout === THEME_TEMPLATE.CLASSIC_BLUE ? "font-urbanBody" : "font-emerald";
  const headingFont = theme.layout === THEME_TEMPLATE.CLASSIC_BLUE ? "font-urbanHeading" : "font-emerald";

  return (
    <>
      <Head>
        <title>{`404 · Not Found · ${theme.name}`}</title>
      </Head>
      <main className={`${bodyFont} flex flex-1 flex-col items-center justify-center gap-4 py-8 text-center`}>
        <p className="text-sm uppercase tracking-[0.35em] text-muted">Error</p>
        <h1 className={`${headingFont} text-4xl font-bold text-foreground`}>404 - Not Found</h1>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          The page you are looking for does not exist. You are still viewing the {theme.name} theme.
        </p>
      </main>
    </>
  );
};

export default NotFoundPage;
