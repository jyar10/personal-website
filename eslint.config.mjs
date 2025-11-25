// eslint.config.mjs (ESLint Flat Config)

import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier";

// Optional plugin imports for rules
import reactHooksPlugin from "eslint-plugin-react-hooks";
import importPlugin from "eslint-plugin-import";

export default defineConfig([
  // Next.js base configs
  ...nextCoreWebVitals,
  ...nextTypescript,

  // Global ignores (replaces .eslintignore)
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),

  // TypeScript + JavaScript rules
  {
    files: ["**/*.{ts,tsx,js,jsx}"],

    plugins: {
      "react-hooks": reactHooksPlugin,
      import: importPlugin,
      "@typescript-eslint": tseslint.plugin,
    },

    rules: {
      // === TypeScript ===
      "@typescript-eslint/no-unused-vars": "warn",

      // === React Hooks ===
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react-hooks/set-state-in-effect": "off", // Allow setState in effects for hydration-safe patterns

      // === Console rules ===
      "no-console": ["warn", { allow: ["warn", "error"] }],

      // === Import Order ===
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index"
          ],
          "newlines-between": "always",
        },
      ],
    },
  },

  // Disable stylistic conflicts (Prettier takes over formatting)
  prettier,
]);
