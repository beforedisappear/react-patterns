import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import boundaries from "eslint-plugin-boundaries";
import importPlugin from "eslint-plugin-import";

export default tseslint.config(
  {
    ignores: ["dist"],
  },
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
      import: importPlugin,
    },
    rules: {
      "import/extensions": [
        "error",
        "never",
        {
          ts: "never",
          tsx: "never",
        },
      ],
    },
  },
  {
    plugins: {
      boundaries,
    },
    settings: {
      "import/resolver": {
        typescript: {
          alwaysTryTypes: true,
        },
      },
      "boundaries/include": ["src/**/*"],
      "boundaries/elements": [
        {
          type: "app",
          pattern: "app",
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
          type: "entities",
          pattern: "entities/*",
          capture: ["entity"],
        },
        {
          type: "kernel",
          pattern: "kernel/*",
          capture: ["segment"],
        },
        {
          type: "shared",
          pattern: "shared/*",
          capture: ["segment"],
        },
      ],
    },
    rules: {
      "boundaries/entry-point": [
        "error",
        {
          default: "disallow",
          rules: [
            {
              target: ["pages", "features", "entities"],
              allow: "index.(ts|tsx)",
            },
            {
              target: ["app", "kernel", "shared"],
              allow: "**/*.*",
            },
          ],
        },
      ],
      "boundaries/element-types": [
        "error",
        {
          default: "allow",
          rules: [
            {
              from: ["pages"],
              message: "Page must not import upper layers (${dependency.type})",
              disallow: ["app"],
            },
            {
              from: "features",
              disallow: ["app", "pages"],
              message:
                "Feature must not import upper layers (${dependency.type})",
            },
            {
              from: ["entities"],
              disallow: ["app", "pages", "features"],
              message:
                "Entity must not import upper layers (${dependency.type})",
            },
            {
              from: ["kernel"],
              disallow: ["app", "pages", "features", "entities"],
              message:
                "Kernel must not import upper layers (${dependency.type})",
            },
            {
              from: ["shared"],
              disallow: ["app", "pages", "features", "entities", "kernel"],
              message:
                "Shared must not import upper layers (${dependency.type})",
            },
            {
              from: ["pages"],
              message: "Page must not import other page",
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
              from: ["features"],
              message: "Feature must not import other feature",
              disallow: [
                [
                  "features",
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
