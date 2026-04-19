import { StoreContainer } from "@/components/store/StoreContainer/StoreContainer";
import { fetchStoreProducts } from "@/lib/products/fetchProducts";
import type { StoreProduct } from "@/lib/products/types";
import { fetchRandomThemeFromThemeApi } from "@/lib/pages/store.utils";
import { useAppTheme } from "@/lib/theme/context/AppThemeContext";
import { buildActiveThemeSetCookieValue } from "@/lib/theme/utils/themeCookie";
import Head from "next/head";
import type { GetServerSideProps, NextPage } from "next";

type StorePageProps = {
  themeId: string;
  products: StoreProduct[];
  hasError: boolean;
};

const StorePageHeadAndBody = ({ hasError, products }: Pick<StorePageProps, "hasError" | "products">) => {
  const theme = useAppTheme();

  return (
    <>
      <Head>
        <title>{`${theme.name} · Store`}</title>
      </Head>
      <StoreContainer hasError={hasError} products={products} />
    </>
  );
};

const StorePage: NextPage<StorePageProps> = (props) => (
  <StorePageHeadAndBody hasError={props.hasError} products={props.products} />
);

export const getServerSideProps: GetServerSideProps<StorePageProps> = async (context) => {
  const { products, hasError } = await fetchStoreProducts();
  const theme = await fetchRandomThemeFromThemeApi(context.req);
  context.res.appendHeader("Set-Cookie", buildActiveThemeSetCookieValue(theme.id));

  return {
    props: {
      products,
      hasError,
      themeId: theme.id
    }
  };
};

export default StorePage;
