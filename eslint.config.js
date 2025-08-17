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
          capture: ["app"],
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
          type: "services",
          pattern: "services/*",
          capture: ["service"],
        },
        {
          type: "interfaces",
          pattern: "interfaces/**",
          capture: ["interfaces"],
        },
        {
          type: "shared",
          pattern: "shared/*",
          capture: ["shared"],
        },
      ],
      "import/resolver": {
        typescript: {
          project: "./tsconfig.json",
          alwaysTryTypes: true,
        },
      },
    },
    rules: {
      // disallow all entry-points by default
      "boundaries/entry-point": [
        "error",
        {
          // disallow all entry-points by default
          default: "disallow",
          rules: [
            {
              target: ["pages", "features", "services"],
              allow: "index.ts",
            },
            {
              target: ["app", "interfaces", "shared"],
              allow: "**/*",
            },
          ],
        },
      ],
      // allow ui to import modules
      "boundaries/element-types": [
        "error",
        {
          default: "allow",
          rules: [
            {
              from: ["pages"],
              disallow: ["app"],
              message: `Pages must not import upper layers`,
            },
            {
              from: ["features"],
              disallow: ["app", "pages"],
              message: `Features must not import upper layers`,
            },
            {
              from: ["services"],
              disallow: ["app", "pages", "features"],
              message: `Services must not import upper layers`,
            },
            {
              from: ["interfaces"],
              disallow: ["app", "pages", "features", "services"],
              message: `Interfaces must not import upper layers`,
            },
            {
              from: ["shared"],
              disallow: ["app", "pages", "features", "services", "interfaces"],
              message: `Shared must not import upper layers`,
            },
            {
              from: ["pages"],
              disallow: [["pages", { page: "!${page}" }]],
              message: "Page can't import other page",
            },
            {
              from: ["features"],
              disallow: [["features", { feature: "!${feature}" }]],
              message: "Feature can't import other feature",
            },
          ],
        },
      ],
    },
  },
);
