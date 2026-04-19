import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "./constants";
import type { Product } from "./types";
import type { StoreProduct } from "./types";

const formatPriceLabel = (price: number): string =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);


const getImageUrl = (product: Product): string => {
  const firstImage = product.images[0];
  if (firstImage) {
    return firstImage;
  }

  if (product.thumbnail) {
    return product.thumbnail;
  }

  return "";
};

const sanitizeText = (value: string, fallback: string): string => {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
};

export const transformProducts = (product: Product): StoreProduct => {
  const {id,title,description,price,rating,reviews} = product;

  const transformedTitle = sanitizeText(title, DEFAULT_TITLE);
  const transformedDescription = sanitizeText(description, DEFAULT_DESCRIPTION);
  const reviewCount =reviews.length;

  return {
    id,
    title:transformedTitle,
    description: transformedDescription,
    priceLabel: formatPriceLabel(price),
    rating,
    reviewCount,
    imageUrl: getImageUrl(product)
  };
};
