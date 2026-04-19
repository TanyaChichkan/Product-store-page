import { STORE_PRODUCTS_EMPTY_MESSAGE } from "./constants";

type StoreProductsEmptyProps = {
  statusTextClassName: string;
};

export const StoreProductsEmpty = ({ statusTextClassName }: StoreProductsEmptyProps) => (
  <div className={statusTextClassName}>{STORE_PRODUCTS_EMPTY_MESSAGE}</div>
);
