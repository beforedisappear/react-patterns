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
      "react-hooks/exhaustive-deps": "off",
    },
  },
  {
    plugins: {
      boundaries,
    },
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
          type: "widgets",
          pattern: "widgets/*",
          capture: ["widget"],
        },
        {
          type: "entities",
          pattern: "entities/*",
        },
        {
          type: "router",
          pattern: "router",
        },
        {
          type: "modules",
          pattern: "src/modules/*",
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
              target: ["router", "modules", "pages"],
              allow: "index.ts",
            },
            {
              target: ["interfaces"],
              allow: "*",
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
              from: ["interfaces"],
              disallow: ["modules", "router", "app", "pages"],
            },
            {
              from: ["pages"],
              disallow: ["app"],
            },
            {
              from: ["widgets"],
              disallow: ["app", "pages"],
            },
            {
              from: ["modules"],
              disallow: ["router"],
            },
            {
              from: ["shared"],
              disallow: ["app", "pages", "interfaces"],
            },
            {
              from: ["modules", "src/modules", "@/modules"],
              message: "Do not import module from other module",
              disallow: [
                [
                  "modules",
                  {
                    module: "!${module}",
                  },
                ],
              ],
            },
            {
              from: ["pages", "src/pages", "@/pages"],
              message: "Do not import module from other module",
              disallow: [
                [
                  "pages",
                  {
                    module: "!${page}",
                  },
                ],
              ],
            },
            {
              from: ["widgets", "src/widgets", "@/widgets"],
              message: "Do not import module from other module",
              disallow: [
                [
                  "widgets",
                  {
                    module: "!${widget}",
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
