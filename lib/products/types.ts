export type ProductReview = {
  rating: number;
  comment: string;
};

export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  thumbnail: string;
  images: string[];
  reviews: ProductReview[];
};

export type ProductsResponse = {
  products: Product[];
};

export type StoreProduct = {
  id: number;
  title: string;
  description: string;
  priceLabel: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
};
