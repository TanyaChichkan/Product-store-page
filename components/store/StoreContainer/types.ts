import { StoreProduct } from "@/lib/products/types";

export type StoreScreenProps = {
  hasError: boolean;
  products: StoreProduct[];
};