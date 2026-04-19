import type { StoreProduct } from "@/lib/products/types";
import type { ThemeConfig } from "@/lib/theme/types/themeCssTypes";

export type ProductCardProps = {
  priority?: boolean;
  product: StoreProduct;
};

export type ProductCardByThemeProps = ProductCardProps & {
  theme: ThemeConfig;
};
