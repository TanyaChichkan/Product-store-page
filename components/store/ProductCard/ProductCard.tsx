import type { ProductCardProps } from "@/components/store/ProductCard/types";
import { ProductCardModernEmerald } from "@/components/store/ProductCard/cards-by-theme/ProductCardModernEmerald";
import { THEME_TEMPLATE, ThemeTemplateName } from "@/lib/theme/constants";
import { useAppTheme } from "@/lib/theme/context/AppThemeContext";
import { ProductCardClassicBlue } from "./cards-by-theme/ProductCardClassicBlue";

export const ProductCard = ({ priority, product }: ProductCardProps) => {
  const theme = useAppTheme();
  const PRODUCT_CARD_BY_VARIANT = {
    [THEME_TEMPLATE.MODERN_EMERALD]: (
      <ProductCardModernEmerald priority={priority} product={product} theme={theme} />
    ),
    [THEME_TEMPLATE.CLASSIC_BLUE]: (
      <ProductCardClassicBlue priority={priority} product={product} theme={theme} />
    )
  };

  return (
    <li className="h-full min-h-0 min-w-0">
      {PRODUCT_CARD_BY_VARIANT[theme.layout as ThemeTemplateName]}
    </li>
  );
};
