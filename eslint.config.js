import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import eslintPluginBoundaries from "eslint-plugin-boundaries";

export default tseslint.config(
  { ignores: ["dist"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
    },
  },
  {
    plugins: {
      boundaries: eslintPluginBoundaries,
    },
    settings: {
      "import/resolver": {
        typescript: {
          alwaysTryTypes: true,
        },
      },
      "boundaries/alias": {
        "@": "src",
      },
      "boundaries/elements": [
        {
          type: "modules",
          pattern: "modules/*",
          capture: ["modules"],
        },
      ],
    },
    rules: {
      "boundaries/entry-point": [
        2,
        {
          // disallow all entry-points by default
          default: "disallow",
          rules: [
            {
              target: ["modules"],
              allow: "index.ts",
            },
          ],
        },
      ],
    },
  },
);
