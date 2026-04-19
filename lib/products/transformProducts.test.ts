import { describe, expect, it } from "vitest";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/products/constants";
import type { Product } from "@/lib/products/types";
import { transformProducts } from "@/lib/products/transformProducts";

const productId = 1;
const titleRaw = "  Real Title  ";
const titleTrimmed = "Real Title";
const descriptionRaw = "  A fine product.  ";
const descriptionTrimmed = "A fine product.";
const price = 12.5;
const priceLabelUsd = "$12.50";
const rating = 4.2;
const stock = 10;
const thumbUrl = "https://example.com/thumb.jpg";
const primaryImageUrl = "https://example.com/a.jpg";
const reviewRatingHigh = 5;
const reviewCommentNice = "nice";
const reviewCountOne = 1;

const blankTitle = "   ";
const blankDescription = "\t";

const firstImagePreferred = "https://first.jpg";
const thumbAlternate = "https://thumb.jpg";

const reviewLowRating = 1;
const reviewLowComment = "a";
const reviewMidRating = 2;
const reviewMidComment = "b";
const reviewCountTwo = 2;

const emptyString = "";
const emptyImages: string[] = [];

const baseProduct = (overrides: Partial<Product> = {}): Product => ({
  id: productId,
  title: titleRaw,
  description: descriptionRaw,
  price,
  rating,
  stock,
  thumbnail: thumbUrl,
  images: [primaryImageUrl],
  reviews: [{ rating: reviewRatingHigh, comment: reviewCommentNice }],
  ...overrides
});

describe("transformProducts", () => {
  it("maps fields and formats USD price label", () => {
    const out = transformProducts(baseProduct());
    expect(out).toMatchObject({
      id: productId,
      title: titleTrimmed,
      description: descriptionTrimmed,
      priceLabel: priceLabelUsd,
      rating,
      reviewCount: reviewCountOne,
      imageUrl: primaryImageUrl
    });
  });

  it("uses DEFAULT_TITLE and DEFAULT_DESCRIPTION for blank strings", () => {
    const out = transformProducts(
      baseProduct({
        title: blankTitle,
        description: blankDescription
      })
    );
    expect(out.title).toBe(DEFAULT_TITLE);
    expect(out.description).toBe(DEFAULT_DESCRIPTION);
  });

  it("prefers images[0] over thumbnail", () => {
    const out = transformProducts(
      baseProduct({
        images: [firstImagePreferred],
        thumbnail: thumbAlternate
      })
    );
    expect(out.imageUrl).toBe(firstImagePreferred);
  });

  it("falls back to thumbnail when images is empty", () => {
    const out = transformProducts(
      baseProduct({
        images: emptyImages,
        thumbnail: thumbAlternate
      })
    );
    expect(out.imageUrl).toBe(thumbAlternate);
  });

  it("uses empty imageUrl when no images and no thumbnail", () => {
    const out = transformProducts(
      baseProduct({
        images: emptyImages,
        thumbnail: emptyString
      })
    );
    expect(out.imageUrl).toBe(emptyString);
  });

  it("sets reviewCount from reviews length", () => {
    expect(
      transformProducts(
        baseProduct({
          reviews: [
            { rating: reviewLowRating, comment: reviewLowComment },
            { rating: reviewMidRating, comment: reviewMidComment }
          ]
        })
      ).reviewCount
    ).toBe(reviewCountTwo);
  });
});
