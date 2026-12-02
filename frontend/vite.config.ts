import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Phase 2: proxy /api to the local backend (`cd backend && npm run dev`) during development.
    // Run with VITE_DATA_SOURCE=api to use it; the default github mode never calls /api.
    proxy: { '/api': 'http://localhost:3000' },
  },
});
