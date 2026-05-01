import { defineConfig } from 'vite';

export default defineConfig({
  base: '/nexora-website/',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three']
        }
      }
    }
  }
});
