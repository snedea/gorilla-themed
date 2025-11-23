import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 3000,
    open: true,  // Auto-open browser to prevent CORS issues
    cors: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true
  }
});
