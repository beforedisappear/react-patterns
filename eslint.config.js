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
          pattern: "router/**",
          capture: ["router"],
        },
        {
          type: "modules",
          pattern: "modules/*",
          capture: ["module"],
        },
        {
          type: "ui",
          pattern: "ui/**",
          capture: ["ui"],
        },
        {
          type: "interfaces",
          pattern: "interfaces/**",
          capture: ["interfaces"],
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
              target: ["router", "modules"],
              allow: "index.ts",
            },
            {
              target: ["ui", "interfaces"],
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
              from: ["modules"],
              disallow: ["router"],
              message: `Modules must not import upper layers`,
            },
            {
              from: ["ui"],
              disallow: ["modules", "router"],
              message: `UI must not import upper layers`,
            },
            {
              from: ["interfaces"],
              disallow: ["ui", "router", "modules"],
              message: `Interfaces must not import upper layers`,
            },
            {
              from: ["modules"],
              disallow: [["modules", { module: "!${module}" }]],
              message: "Module can't import other module",
            },
          ],
        },
      ],
    },
  },
);
