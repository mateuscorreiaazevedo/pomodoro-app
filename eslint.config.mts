import js from '@eslint/js';
import json from '@eslint/json';
import prettier from 'eslint-plugin-prettier/recommended';
import pluginReact from 'eslint-plugin-react';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  // Ignora pastas e arquivos que não precisam de lint
  {
    ignores: [
      'node_modules/**',
      '.expo/**',
      'dist/**',
      'build/**',
      '.vscode/**',
      'android/**',
      'ios/**',
      '*.config.js',
      '*.json',
    ],
  },
  // Configuração para arquivos JS/TS/JSX/TSX
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser },
    rules: {
      'prettier/prettier': 'error',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'no-console': 'warn',
      '@typescript-eslint/no-explicit-any': 'error',
      'max-len': ['error', { code: 100 }],
      indent: ['error', 2],
      quotes: ['error', 'single'],
      '@typescript-eslint/no-require-imports': 'off',
      'no-undef': 'off',
    },
  },
  // TypeScript
  ...tseslint.configs.recommended,
  // React
  {
    files: ['**/*.{jsx,tsx}'],
    ...pluginReact.configs.flat.recommended,
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
    },
  },
  // JSON (separado, sem as regras de código)
  {
    files: ['**/*.json'],
    plugins: { json },
    language: 'json/json',
    rules: {
      'json/no-duplicate-keys': 'error',
    },
  },
  // Prettier (deve vir por último)
  prettier,
]);
