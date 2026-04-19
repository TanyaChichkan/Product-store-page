import { buildProductCardMetaLine } from "../utils";
import { ProductImage } from "@/components/shared/ProductImage/ProductImage";
import type { ProductCardByThemeProps } from "@/components/store/ProductCard/types";
import { getProductCardShellStyle } from "@/components/store/ProductCard/utils";

export const ProductCardModernEmerald = ({ priority, product, theme }: ProductCardByThemeProps) => {
  const meta = buildProductCardMetaLine(product);

  return (
    <article className="flex flex-col gap-6 bg-card-bg" style={getProductCardShellStyle(theme)}>
      <div className="relative w-full overflow-hidden bg-card-image-bg">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 bg-card-image-overlay"
          role="presentation"
        />
        <div className="relative z-0 h-card-modern-image w-full min-h-0 overflow-hidden">
          <ProductImage
            alt={product.title}
            className="relative size-full min-h-0"
            imageUrl={product.imageUrl}
            priority={priority}
          />
        </div>
      </div>
      <div className="flex flex-col">
        <h3 className="font-emerald text-store-modern-card-title font-medium text-foreground">{product.title}</h3>
        <p className="pt-[3px] font-emerald text-store-modern-card-meta font-normal text-muted">{meta}</p>
      </div>
    </article>
  );
};
