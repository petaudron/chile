import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist/**', 'node_modules/**', 'coverage/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      // El paquete es la fuente de verdad de otros repos: nada de any implícito ni explícito.
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-unnecessary-condition': 'error',
    },
  },
  {
    files: ['src/__tests__/**'],
    rules: { '@typescript-eslint/no-unnecessary-condition': 'off' },
  },
  {
    // Los archivos de configuración de la raíz quedan fuera del tsconfig, que solo incluye
    // src/. Sin esto, las reglas con información de tipos no los pueden parsear y el
    // pre-commit falla al tocar vitest.config.ts.
    files: ['*.config.ts', '*.config.mjs', '*.config.js'],
    extends: [tseslint.configs.disableTypeChecked],
  },
);
