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
            ['^@/features.*'],
            ['^@/services.*'],
            ['^@/kernel.*'],
            ['^@/shared.*'],
          ],
        },
      ],
    },
  },
  {
    languageOptions: {
      globals: globals.browser,
      parser: typescriptParser,
    },
    plugins: {
      '@typescript-eslint': typescriptEslintPlugin,
      boundaries,
    },
    settings: {
      'boundaries/include': ['src/**/*'],
      'boundaries/elements': [
        {
          type: 'app',
          pattern: '1_app',
        },
        {
          type: 'pages',
          pattern: '2_pages/*',
          capture: ['page'],
        },
        {
          type: 'features',
          pattern: '3_features/*',
          capture: ['feature'],
        },
        {
          type: 'services',
          pattern: '4_services/*',
          capture: ['service'],
        },
        {
          type: 'kernel',
          pattern: '5_kernel/*',
        },
        {
          type: 'shared',
          pattern: '6_shared/*',
        },
      ],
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
              target: ['pages', 'features', 'services', 'widgets'],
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
              message:
                'Page must not import upper layers (${dependency.type})',
              disallow: ['app'],
            },
            {
              from: 'features',
              disallow: ['app', 'pages'],
              message:
                'Feature must not import upper layers (${dependency.type})',
            },
            {
              from: ['services'],
              disallow: ['app', 'pages', 'features'],
              message:
                'Entity must not import upper layers (${dependency.type})',
            },
            {
              from: ['kernel'],
              disallow: ['app', 'pages', 'features', 'services'],
              message:
                'Kernel must not import upper layers (${dependency.type})',
            },
            {
              from: ['shared'],
              disallow: [
                'app',
                'pages',
                'features',
                'services',
                'kernel',
              ],
              message:
                'Shared must not import upper layers (${dependency.type})',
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
