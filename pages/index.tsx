import type { GetServerSideProps, NextPage } from "next";

const HomePage: NextPage = () => {
  return null;
};

export const getServerSideProps: GetServerSideProps = async () => {
  return {
    notFound: true
  };
};

export default HomePage;
