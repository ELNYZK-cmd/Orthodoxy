import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/katameros': {
        target: 'https://api.katameros.app',
        changeOrigin: true,
        rewrite: (p) => p.replace('/api/katameros/', '/readings/gregorian/') + '?languageId=3&bibleId=11',
      },
    },
  },
  build: { outDir: 'dist', sourcemap: true },
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
});
