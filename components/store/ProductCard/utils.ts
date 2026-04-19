import type { StoreProduct } from "@/lib/products/types";
import type { CSSProperties } from "react";
import type { ThemeConfig } from "@/lib/theme/types/themeCssTypes";


export const buildProductCardMetaLine = (product: StoreProduct): string =>
  `${product.priceLabel} • ${product.rating.toFixed(1)} (${product.reviewCount})`;

export const formatProductCardRating = (rating: number): string => rating.toFixed(1);

export const truncateProductTitleToWordCount = (title: string, maxWords: number): string => {
  const words = title.trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) {
    return "";
  }
  if (words.length <= maxWords) {
    return words.join(" ");
  }
  return `${words.slice(0, maxWords).join(" ")}…`;
};


export const getProductCardShellStyle = (theme: ThemeConfig): CSSProperties =>
  ({
    "--card-bg-color": theme.colors.cardBg,
    "--card-image-bg-color": theme.colors.cardImageBg,
    "--card-image-overlay-color": theme.colors.cardImageOverlay
  }) as CSSProperties;

