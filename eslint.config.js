import js from '@eslint/js'
import globals from 'globals'
import hooks from 'eslint-plugin-react-hooks'
import refresh from 'eslint-plugin-react-refresh'

export default [
  { ignores: ['dist/**', 'node_modules/**'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      // CONCEPT: JSX
      // Enable JSX parsing so ESLint can inspect component markup alongside JavaScript.
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { 'react-hooks': hooks, 'react-refresh': refresh },
    rules: {
      ...js.configs.recommended.rules,
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z]' }],
      // CONCEPT: Rules of Hooks
      // Flag Hooks used conditionally or outside components and custom Hooks.
      'react-hooks/rules-of-hooks': 'error',
      // CONCEPT: Effect Dependencies
      // Check whether effect dependency lists account for the reactive values the effects read.
      'react-hooks/exhaustive-deps': 'warn',
      'react-refresh/only-export-components': 'warn',
    },
  },
]
