import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_CONFIG } from './src/config';

export default defineConfig({
  site: SITE_CONFIG.siteUrl,
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
