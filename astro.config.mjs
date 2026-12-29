import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { oldPaths } from './src/data/old-paths.mjs';

export default defineConfig({
  site: 'https://www.ponup.com',
  // Keeps /privacy-policy.html at the address app stores already know.
  build: { format: 'preserve' },
  integrations: [
    sitemap({ filter: (page) => !oldPaths.some((p) => new URL(page).pathname.replace(/\/$/, '') === `/${p.from}`) }),
  ],
});
