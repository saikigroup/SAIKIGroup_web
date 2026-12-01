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
    // Vendored minified PDF.js worker, not authored application code.
    "public/pdf.worker.min.mjs",
  ]),
  {
    // These standalone Node.js test harnesses intentionally use CommonJS.
    files: ["tests/jobseek-fixture.cjs", "tests/jobseek-release.cjs", "tests/portfolio-routes.cjs"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
]);

export default eslintConfig;
