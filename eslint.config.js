import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import boundaries from 'eslint-plugin-boundaries';

export default tseslint.config(
  { ignores: ['dist'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  {
    plugins: { boundaries },
    settings: {
      'boundaries/elements': [
        {
          type: 'card',
          pattern: 'card',
        },
        {
          type: 'card-modal',
          pattern: 'card-modal',
        },
        {
          type: 'column',
          pattern: 'column',
        },
        {
          type: 'column-modal',
          pattern: 'column-modal',
        },
        {
          type: 'layout',
          pattern: 'layout',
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
        2,
        {
          default: 'disallow',
          rules: [
            {
              target: ['card', 'card-modal', 'column', 'column-modal', 'layout'],
              allow: 'index.ts',
            },
          ],
        },
      ],
    },
  },
);
