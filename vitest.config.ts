/// <reference types="vitest" />
/// <reference types="vite/client" />

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // Simula el entorno de navegador
    globals: true, // Permite usar funciones globales como describe, it, expect sin importar
    setupFiles: './setup-test.ts', // Archivo para setup adicional
    css: true, // Permite importar CSS en los tests
    typecheck: {
      tsconfig: './tsconfig.spec.json', // Especifica el archivo tsconfig para la comprobación de tipos
    },
  },
});
