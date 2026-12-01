import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';
import react from '@astrojs/react';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwind(), tsconfigPaths()],
  },
  output: 'static',
  site: 'https://skytelservices.com',
  prefetch: true,
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
    assets: 'assets',
  },
});
