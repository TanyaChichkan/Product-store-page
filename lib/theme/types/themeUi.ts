export type ThemeStoreHeaderVariant = "modernCentered" | "urbanClassic";

export type ThemeStoreProductCardVariant = "emeraldCatalog" | "urbanBrutalist";

export type ThemeStoreShellUi = {
  gridClassName: string;
  headerVariant: ThemeStoreHeaderVariant;
  headerContainerClassName: string;
  headerTitleWrapperClassName: string;
  headerTitleClassName: string;
  headerDividerClassName: string;
  statusTextClassName: string;
};

export type ThemeStoreProductCardUi = {
  variant: ThemeStoreProductCardVariant;
};

export type ThemeStoreUi = {
  shell: ThemeStoreShellUi;
  productCard: ThemeStoreProductCardUi;
};
