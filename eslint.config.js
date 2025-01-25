import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import boundaries from "eslint-plugin-boundaries";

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
    plugins: { boundaries },

    settings: {
      "boundaries/elements": [
        {
          type: "router",
          pattern: "router/*",
        },
        {
          type: "modules",
          pattern: "modules/*",
          capture: ["module"],
        },
        {
          type: "interfaces",
          pattern: "interfaces/*",
        },
      ],
      "import/resolver": {
        typescript: {
          alwaysTryTypes: true,
        },
      },
    },
    rules: {
      "boundaries/entry-point": [
        2,
        {
          default: "disallow",
          rules: [
            {
              target: ["interfaces", "modules", "router"],
              allow: "index.ts",
            },
          ],
        },
      ],
      "boundaries/element-types": [
        2,
        {
          // disallow all local imports by default
          default: "disallow",
          rules: [
            {
              // from helper elements
              from: ["interfaces"],
              // allow importing helper elements
              disallow: ["router", "modules"],
            },
            {
              from: ["modules"],
              disallow: ["router"],
            },
            {
              from: ["modules"],
              message: "Module mustnt import other feature",
              disallow: [
                [
                  "modules",
                  {
                    module: "!${module}",
                  },
                ],
              ],
            },
          ],
        },
      ],
    },
  },
);
