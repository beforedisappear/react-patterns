import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import boundaries from "eslint-plugin-boundaries";
import typescriptParser from "@typescript-eslint/parser";
import typescriptEslintPlugin from "@typescript-eslint/eslint-plugin";

export default tseslint.config(
  { ignores: ["dist"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parser: typescriptParser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
      "@typescript-eslint": typescriptEslintPlugin,
      boundaries,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
      ...boundaries.configs.recommended.rules,
      "boundaries/entry-point": [2, {
          // disallow all entry-points by default
          "default": "disallow",
          "rules": [
            {
              // when importing components or modules
              "target": ["card", "column", "dnd", "app", "modal"],
              // only allow index.js
              "allow": "index.ts",
            }
          ]
        }
      ]
    },
    settings: {
      "import/resolver": {
        typescript: {
          alwaysTryTypes: true,
        },
      },
      "boundaries/elements": [
        {
          type: "card",
          pattern: "card"
        },
        {
          type: "column",
          pattern: "column"
        },
        {
          type: "modal",
          pattern: "modal"
        },
        {
          type: "app",
          pattern: "app"
        },
        {
          type: "dnd",
          pattern: "dnd"
        }
      ]
    },
  },
);
