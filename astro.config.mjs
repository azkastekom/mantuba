// @ts-check
import { defineConfig, passthroughImageService } from 'astro/config';

// SITE_URL di-set saat deploy (mis. https://mantuba.com). Dipakai untuk canonical & sitemap.
export default defineConfig({
  site: process.env.SITE_URL || 'https://mantuba.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  image: { service: passthroughImageService() },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
