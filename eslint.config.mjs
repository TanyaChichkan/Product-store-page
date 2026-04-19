import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    files: ["pages/404.tsx"],
    rules: {
      // Next.js forbids getInitialProps/getServerSideProps on pages/404; theme is synced from cookie once.
      "react-hooks/set-state-in-effect": "off"
    }
  }
]);

export default eslintConfig;
