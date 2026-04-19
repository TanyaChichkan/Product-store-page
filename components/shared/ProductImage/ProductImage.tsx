import Image from "next/image";
import { ProductImageProps } from "./types";

export const ProductImage = ({ alt, className, imageUrl, priority }: ProductImageProps) => {
  if (!imageUrl) {
    return (
      <div aria-label={alt} className={className} role="img">
        <div className="flex size-full items-center justify-center bg-secondary text-[10px] uppercase tracking-wide text-muted">
          No image
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <Image
        alt={alt}
        className="object-contain object-center"
        fill
        priority={priority}
        sizes="(min-width: 1280px) 400px, (min-width: 768px) 45vw, 92vw"
        src={imageUrl}
      />
    </div>
  );
};
