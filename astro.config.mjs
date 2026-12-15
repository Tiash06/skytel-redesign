import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  integrations: [react(), sitemap()],
  vite: {
    plugins: [
      tailwindcss({
        safelist: [
          'glass-panel',
          'glass',
          'glass-strong',
          'hero-glow',
          'grid_bg',
          'card-tier-1',
          'card-tier-2',
          'card-tier-3',
          'header-hairline',
          'spotlight-card',
          'ambient-canvas',
          'bpv-viewport',
          'bpv-svg',
          'display-hero',
          'text-brand-200',
          'lead-text-brand-200',
          'tabular-nums',
          'products-stage',
          'rate-finder',
          'mega-menu-trigger',
          'mega-menu-panel',
          'mega-menu-grid',
          'mega-menu-item',
          'mega-menu-icon',
          'mega-menu-text',
          'mega-menu-name',
          'mega-menu-desc',
          'mega-menu-footer',
          'mega-menu-footer-link',
          'mega-menu-scrim',
        ],
      }),
    ],
  },
  output: 'static',
  site: 'https://skytelservices.com',
  prefetch: true,
  compressHTML: true,
  transitions: true,
  build: {
    inlineStylesheets: 'auto',
    assets: 'assets',
  },
});
