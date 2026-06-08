import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuración de Vite para desarrollo rápido con React (compatible con VS Code).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
});
