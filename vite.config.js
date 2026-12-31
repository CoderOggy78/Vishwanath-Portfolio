import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { routes } from './src/routes.js';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-page-entries',
      apply: 'build',
      enforce: 'post',
      generateBundle(_, bundle) {
        const homepage = bundle['index.html'];
        for (const route of routes.slice(1)) {
          this.emitFile({
            type: 'asset',
            fileName: route.path.slice(1) + 'index.html',
            source: homepage.source.replace(
              /<title>.*?<\/title>/,
              '<title>' + route.title.replaceAll('&', '&amp;') + ' | Vishwanath Barve</title>',
            ),
          });
        }
      },
    },
  ],
  server: {
    port: 3000,
    host: true,
  },
});
