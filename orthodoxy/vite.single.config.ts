import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// نسخة الملف الواحد: كل الشيفرة والأنماط داخل index.html. البيانات الكبيرة تُدمج لاحقًا بـ tools/build-single.mjs.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  publicDir: false,
  define: { 'import.meta.env.VITE_SINGLE': 'true' },
  build: { outDir: 'dist-single', emptyOutDir: true, sourcemap: false, assetsInlineLimit: 100000000 },
});
