import { DUMMY_JSON_PRODUCTS_URL, PRODUCTS_FETCH_TIMEOUT_MS } from "./constants";
import { transformProducts } from "./transformProducts";
import type { ProductsResponse } from "./types";
import type { StoreProduct } from "./types";

export type FetchProductsResult = {
  products: StoreProduct[];
  hasError: boolean;
};

const parseJson = async (response: Response): Promise<ProductsResponse | null> => {
  try {
    return (await response.json()) as ProductsResponse;
  } catch {
    return null;
  }
};

export const fetchStoreProducts = async (): Promise<FetchProductsResult> => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), PRODUCTS_FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(DUMMY_JSON_PRODUCTS_URL, {
      signal: controller.signal,
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      return { products: [], hasError: true };
    }

    const data = await parseJson(response);
    const rawProducts = data?.products ?? [];
    const products: StoreProduct[] = rawProducts.map((item) => transformProducts(item));

    return { products, hasError: false };
  } catch {
    return { products: [], hasError: true };
  } finally {
    clearTimeout(timeout);
  }
};
