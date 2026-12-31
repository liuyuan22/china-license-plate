import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: process.env.PAGES_BASE ?? '/',
  plugins: [
    {
      name: 'strip-dev-only-html',
      transformIndexHtml(html) {
        return command === 'build'
          ? html.replace(/<!--\s*dev-only:start\s*-->[\s\S]*?<!--\s*dev-only:end\s*-->\s*/g, '')
          : html;
      }
    }
  ],
  build: {
    outDir: fileURLToPath(new URL('./dist', import.meta.url)),
    emptyOutDir: true
  },
  server: {
    port: 5173
  }
}));
