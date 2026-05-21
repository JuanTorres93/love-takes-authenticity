/// <reference types="vitest" />
// Allows importing of React not to be explicit in every file
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),

      react: path.resolve(__dirname, '../node_modules/react'),
      'react-dom': path.resolve(__dirname, '../node_modules/react-dom'),
    },
    dedupe: ['react', 'react-dom'],
  },
  plugins: [react()],
  test: {
    globals: true, // use describe/it/expect without import
    environment: 'jsdom', // for React
    setupFiles: ['tests/setup.ts'],
    env: { TZ: 'UTC' },
    include: ['src/**/__tests__/**/*.{spec,test}.{ts,tsx}', 'tests/**/*.{spec,test}.{ts,tsx}'],
  },
});
