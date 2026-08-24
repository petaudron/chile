import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/__tests__/**/*.test.ts'],
    // Los tests de fecha asumen esta zona en el runner; el código la fija explícitamente,
    // pero dejarla acá hace que un fallo por zona horaria sea evidente.
    environment: 'node',
  },
});
