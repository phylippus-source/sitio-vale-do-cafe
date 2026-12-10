import js from '@eslint/js';
import globals from 'globals';

export default [
  {
    ignores: [
      'dist/**',
      'dist-debug/**',
      'legacy/**',
      'golden/**',
      'node_modules/**',
      'tests/*.js',
    ],
  },
  js.configs.recommended,
  {
    files: ['src/**/*.js'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'module', globals: { ...globals.browser } },
    rules: {
      'no-var': 'error',
      'prefer-const': 'error',
      'no-undef': 'error',
      'no-unused-vars': ['warn', { args: 'none' }],
      'max-len': [
        'warn',
        {
          code: 100,
          ignoreStrings: true,
          ignoreComments: true,
          ignoreTemplateLiterals: true,
          ignoreRegExpLiterals: true,
        },
      ],
      'max-lines-per-function': ['warn', { max: 80, skipBlankLines: true, skipComments: true }],
      'no-restricted-syntax': [
        'error',
        {
          selector: 'Literal[raw=/^0x[0-9a-fA-F]{6}$/i]',
          message:
            'Use a paleta central (src/config/palette.js) em vez de cores hexadecimais soltas.',
        },
      ],
    },
  },
  {
    files: ['src/config/palette.js'],
    rules: {
      'no-restricted-syntax': 'off',
    },
  },
  {
    files: ['tests/unit/**/*.js', 'vitest.config.js'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'module', globals: { ...globals.node } },
    rules: {
      'no-var': 'error',
      'prefer-const': 'error',
      'no-undef': 'error',
      'no-unused-vars': ['warn', { args: 'none' }],
    },
  },
];
