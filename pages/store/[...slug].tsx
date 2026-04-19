import type { GetServerSideProps, NextPage } from "next";

const StoreCatchAllPage: NextPage = () => {
  return null;
};

export const getServerSideProps: GetServerSideProps = async () => {
  return {
    notFound: true
  };
};

export default StoreCatchAllPage;
