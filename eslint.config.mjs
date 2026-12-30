import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // <a href> links are used deliberately for external/affiliate URLs and
      // generated routes; Next <Link> is used for internal navigation.
      "@next/next/no-html-link-for-pages": "off",
      // Apostrophes/quotes in long-form copy; prefer readable text over escapes.
      "react/no-unescaped-entities": "off",
    },
  },
  {
    // Node maintenance scripts run with plain `node`, not the bundler.
    files: ["scripts/**/*.js"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },
]);
export default eslintConfig;
