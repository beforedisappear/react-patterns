import pluginJs from '@eslint/js';
import typescriptEslintPlugin from '@typescript-eslint/eslint-plugin';
import typescriptParser from '@typescript-eslint/parser';
import boundaries from 'eslint-plugin-boundaries';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import pluginReact from 'eslint-plugin-react';
import simpleImportSort from 'eslint-plugin-simple-import-sort'; // Import the plugin
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** @type {import('eslint').Linter.FlatConfig[]} */
export default [
  { files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'] },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  eslintPluginPrettierRecommended,
  {
    plugins: {
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      'simple-import-sort/exports': 'error',
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            ['^@/app.*'],
            ['^@/pages.*'],
            ['^@/widgets.*'],
            ['^@/feature.*'],
            ['^@/entities.*'],
            ['^@/shared.*'],
          ],
        },
      ],
    },
  },
  {
    languageOptions: { globals: globals.browser, parser: typescriptParser },
    plugins: {
      '@typescript-eslint': typescriptEslintPlugin,
      boundaries,
    },
    settings: {
      'boundaries/include': ['src/**/*'],
      'boundaries/elements': [
        {
          type: 'app',
          pattern: 'app',
        },
        {
          type: 'pages',
          pattern: 'pages/*',
          capture: ['page'],
        },
        {
          type: 'widgets',
          pattern: 'widgets/*',
          capture: ['widget'],
        },
        {
          type: 'features',
          pattern: 'features/*',
          capture: ['feature'],
        },
        {
          type: 'entities',
          pattern: 'entities/*',
          capture: ['entity'],
        },
        {
          type: 'kernel',
          pattern: 'kernel/*',
        },
        {
          type: 'shared',
          pattern: 'shared/*',
        },
      ],
      'boundaries/alias': {
        '@': 'src',
      },
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
        },
      },
    },
    rules: {
      'boundaries/entry-point': [
        'error',
        {
          default: 'disallow',
          rules: [
            {
              target: ['pages', 'features', 'entities', 'widgets'],
              allow: 'index.ts',
            },
            {
              target: ['app', 'shared', 'kernel'],
              allow: '**/*.*',
            },
          ],
        },
      ],
      'boundaries/element-types': [
        'error',
        {
          default: 'allow',
          rules: [
            {
              from: ['pages'],
              message: 'Page must not import upper layers (${dependency.type})',
              disallow: ['app'],
            },
            {
              from: 'features',
              disallow: ['app', 'pages'],
              message: 'Feature must not import upper layers (${dependency.type})',
            },
            {
              from: ['entities'],
              disallow: ['app', 'pages', 'features'],
              message: 'Entity must not import upper layers (${dependency.type})',
            },
            {
              from: ['kernel'],
              disallow: ['app', 'pages', 'features', 'entities'],
              message: 'Kernel must not import upper layers (${dependency.type})',
            },
            {
              from: ['shared'],
              disallow: ['app', 'pages', 'features', 'entities', 'kernel'],
              message: 'Shared must not import upper layers (${dependency.type})',
            },
            {
              from: ['pages'],
              message: 'Page must not import other page',
              disallow: [
                [
                  'pages',
                  {
                    page: '!${page}',
                  },
                ],
              ],
            },
            {
              from: ['features'],
              message: 'Feature must not import other feature',
              disallow: [
                [
                  'features',
                  {
                    feature: '!${feature}',
                  },
                ],
              ],
            },
          ],
        },
      ],
    },
  },
];
