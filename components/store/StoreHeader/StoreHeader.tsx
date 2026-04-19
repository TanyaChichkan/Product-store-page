import type { AriaRole } from "react";
import { useAppTheme } from "@/lib/theme/context/AppThemeContext";
import { getThemeStoreUi } from "@/lib/theme/utils/themeSelect";

export const StoreHeader = () => {
  const theme = useAppTheme();
  const { shell } = getThemeStoreUi(theme);
  const hasDivider = Boolean(shell.headerDividerClassName);

  const dividerClassName = hasDivider ? shell.headerDividerClassName : "";
  const dividerRole: AriaRole | undefined = hasDivider ? "presentation" : "none";
  const dividerAriaHidden = dividerRole === "presentation";

  return (
    <header className={shell.headerContainerClassName}>
      <h1 className={shell.headerTitleClassName}>{theme.name}</h1>
      {hasDivider ? (
        <div aria-hidden={dividerAriaHidden} className={dividerClassName} role={dividerRole} />
      ) : null}
    </header>
  );
};
