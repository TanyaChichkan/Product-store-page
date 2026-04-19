import { CartArrowIcon } from "@/components/shared/icons/CartArrowIcon";
import { StarIcon } from "@/components/shared/icons/StarIcon";
import { ProductImage } from "@/components/shared/ProductImage/ProductImage";
import type { ProductCardByThemeProps } from "@/components/store/ProductCard/types";
import { getProductCardShellStyle } from "@/components/store/ProductCard/utils";
import { formatProductCardRating, truncateProductTitleToWordCount } from "../utils";

export const ProductCardClassicBlue = ({ priority, product, theme }: ProductCardByThemeProps) => {
  const ratingLabel = `Average rating ${formatProductCardRating(product.rating)} out of 5`;
  const productTitle = truncateProductTitleToWordCount(product.title, 2)
  const productRating = formatProductCardRating(product.rating)

  return (
    <article
      className="flex h-full min-h-0 min-w-0 flex-col border-4 border-border bg-card-bg shadow-brutalist"
      style={getProductCardShellStyle(theme)}
    >
      <div className="relative w-full border-b-4 border-border bg-card-image-bg">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 bg-card-image-overlay"
          role="presentation"
        />
        <div className="relative z-0 h-card-classic-image w-full overflow-hidden">
          <ProductImage alt={product.title} className="relative size-full" imageUrl={product.imageUrl} priority={priority} />
        </div>
      </div>
      <div className="flex min-h-0 min-w-0 w-full flex-1 flex-col p-6">
        <div className="flex min-w-0 items-start justify-between gap-4">
          <h3
            className="min-w-0 flex-1 break-words font-urbanHeading text-store-classic-card-title font-bold uppercase leading-tight text-foreground line-clamp-2"
            title={product.title}
          >
            <span className="xl:hidden">{product.title}</span>
            <span className="hidden xl:inline">{productTitle}</span>
          </h3>
          <div
            aria-label={ratingLabel}
            className="flex shrink-0 items-center gap-1 border-2 border-border bg-primary px-2 py-0.5 font-urbanBody text-xs font-bold leading-4 text-button-text"
          >
            <StarIcon className="text-button-text" />
            <span>{productRating}</span>
          </div>
        </div>
        <p className="mb-6 min-h-0 flex-1 line-clamp-4 font-urbanBody text-store-classic-description font-normal text-muted xl:mb-[1.875rem] xl:min-h-card-classic-desc xl:max-w-card-classic-desc xl:line-clamp-3">
          {product.description}
        </p>
        <div className="mt-auto grid min-w-0 grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-4">
          <p
            className="min-w-0 font-urbanHeading text-store-classic-price font-bold text-foreground md:truncate"
            title={product.priceLabel}
          >
            {product.priceLabel}
          </p>
          <button
            aria-label={`Add ${product.title} to cart`}
            className="flex h-card-classic-cta w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap border-2 border-border bg-primary font-urbanBody text-sm font-extrabold uppercase leading-5 text-button-text shadow-brutalist-button outline-none ring-offset-2 ring-offset-background transition hover:-translate-x-px hover:-translate-y-px hover:shadow-brutalist-button-hover focus-visible:ring-2 focus-visible:ring-border md:w-card-classic-cta md:justify-self-end"
            type="button"
          >
            <span>Add to Cart</span>
            <CartArrowIcon className="text-button-text" />
          </button>
        </div>
      </div>
    </article>
  );
};
