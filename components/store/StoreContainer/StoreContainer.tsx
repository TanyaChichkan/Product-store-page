import { StoreHeader } from "@/components/store/StoreHeader/StoreHeader";
import { StoreProductsEmpty } from "@/components/store/StoreProductsEmpty/StoreProductsEmpty";
import { StoreProductsLoadError } from "@/components/store/StoreProductsLoadError/StoreProductsLoadError";
import { ProductCard } from "../ProductCard/ProductCard";
import { STORE_PAGE_MAIN_CLASSNAME } from "./constants";
import type { StoreScreenProps } from "./types";
import { useAppTheme } from "@/lib/theme/context/AppThemeContext";
import { getThemeStoreUi } from "@/lib/theme/utils/themeSelect";

export const StoreContainer = ({ hasError, products = [] }: StoreScreenProps) => {
  const theme = useAppTheme();
  const storeUi = getThemeStoreUi(theme);
  const { shell } = storeUi;
  const isHeaderRendered = !hasError && products.length;

  const getInnerComponent = () => {
    if (!products.length) {
      return (
        <StoreProductsEmpty statusTextClassName={shell.statusTextClassName} />
      );
    }

    if (hasError) {
      return (
        <StoreProductsLoadError statusTextClassName={shell.statusTextClassName} />
      );
    } 

    return (
      <>
        <section aria-label="Product catalog">
          <ul className={shell.gridClassName}>
            {products.map((product, index) => (
              <ProductCard key={product.id} priority={index === 0} product={product} />
            ))}
          </ul>
        </section>
      </>
    );
  };

  return (
    <>
      {isHeaderRendered && <StoreHeader />}
      <main className={STORE_PAGE_MAIN_CLASSNAME}>
        {getInnerComponent()}
      </main>
    </>
  );
};
