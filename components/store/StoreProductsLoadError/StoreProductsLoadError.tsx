import { STORE_PRODUCTS_LOAD_ERROR_MESSAGE, StoreProductsLoadErrorProps } from "./constants";

export const StoreProductsLoadError = ({ statusTextClassName }: StoreProductsLoadErrorProps) => (
  <div className={statusTextClassName}>{STORE_PRODUCTS_LOAD_ERROR_MESSAGE}</div>
);
