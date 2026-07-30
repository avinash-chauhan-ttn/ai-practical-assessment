import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'node',
    include: ['tests/**/*.test.{js,jsx}'],
    environmentMatchGlobs: [['tests/**/*.test.jsx', 'happy-dom']],
    setupFiles: ['./tests/vitest.setup.js'],
    fileParallelism: false,
  },
});
