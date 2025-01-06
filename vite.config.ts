import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@/app': path.resolve(__dirname, './src/1_app'),
      '@/pages': path.resolve(__dirname, './src/2_pages'),
      '@/features': path.resolve(__dirname, './src/3_features'),
      '@/services': path.resolve(__dirname, './src/4_services'),
      '@/kernel': path.resolve(__dirname, './src/5_kernel'),
      '@/shared': path.resolve(__dirname, './src/6_shared'),
    },
  },
});
