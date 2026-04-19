import { THEME_TEMPLATE } from "@/lib/theme/constants/index";
import type { StoreLayoutVariant } from "@/lib/theme/types/themeCssTypes";
import type { ThemeStoreUi } from "@/lib/theme/types/themeUi";

export const THEME_STORE_UI_BY_CONFIG = {
  [THEME_TEMPLATE.MODERN_EMERALD]: {
    shell: {
      gridClassName:
        "grid grid-cols-1 gap-x-[2rem] gap-y-[2.03125rem] sm:grid-cols-2 lg:grid-cols-4",
      headerVariant: "modernCentered",
      headerContainerClassName:
        "flex w-full flex-col items-center bg-header-bg text-center",
      headerTitleWrapperClassName: "",
      headerTitleClassName: "font-emerald text-store-hero-modern font-bold uppercase text-foreground",
      headerDividerClassName: "mt-6 h-px w-[3rem] shrink-0 bg-border",
      statusTextClassName: "text-center font-emerald text-sm text-muted"
    },
    productCard: {
      variant: "emeraldCatalog"
    }
  },
  [THEME_TEMPLATE.CLASSIC_BLUE]: {
    shell: {
      gridClassName: "grid grid-cols-1 gap-store-grid md:grid-cols-2 xl:grid-cols-3",
      headerVariant: "urbanClassic",
      headerContainerClassName:
        "flex w-full flex-col bg-header-bg max-w-[6.25rem]",
      headerTitleWrapperClassName: "",
      headerTitleClassName: "w-full font-urbanHeading text-store-display font-bold uppercase text-foreground",
      headerDividerClassName: "",
      statusTextClassName: "font-urbanBody text-base text-muted"
    },
    productCard: {
      variant: "urbanBrutalist"
    }
  }
} satisfies Record<StoreLayoutVariant, ThemeStoreUi>;
