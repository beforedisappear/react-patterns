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
          type: "app",
          pattern: "app/*",
        },
        {
          type: "pages",
          pattern: "pages/*",
          capture: ["page"],
        },
         {
          type: "features",
          pattern: "features/*",
          capture: ["feature"],
        },
        {
          type: "interfaces",
          pattern: "interfaces/*",
        },
        {
          type: "shared",
          pattern: "shared",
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
              target: ["pages", "features"],
              allow: "index.ts",
            },
            {
              target: ["shared", "interfaces", "app"],
              allow: "*",
            },
            {
              target: ["shared"],
              allow: ["*", "*/*/index.ts"],
            },
          ],
        },
      ],
      "boundaries/element-types": [
        2,
        {
          default: "allow",
          rules: [
            {
              from: "interfaces",
              disallow: ["app", "shared", "modules, features"],
            },
            {
              from: "pages",
              disallow: ["app"],
            },
            {
              from: "features",
              disallow: ["pages", "app"],
            },
             {
              from: "shared",
              disallow: ["app", "modules", "features"],
            },
            {
              from: ["pages"],
              message: "Module must not import other module",
              disallow: [
                [
                  "page",
                  {
                    module: "!${page}",
                  },
                ],
              ],
            },
             {
              from: ["features"],
              message: "Feature must not import other feature",
              disallow: [
                [
                  "feature",
                  {
                    module: "!${feature}",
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
