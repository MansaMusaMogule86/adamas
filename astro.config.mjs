import { defineConfig } from 'astro/config';

// SITE_URL is deliberately not hard-coded: the production domain has not been confirmed.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
