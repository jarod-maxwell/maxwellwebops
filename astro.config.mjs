import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://maxwellwebops.com',
  integrations: [
    sitemap({
      filter: (page) => page !== 'https://maxwellwebops.com/thanks/',
    }),
  ],
});