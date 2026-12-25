import { defineConfig } from 'astro/config';

// Static output (Astro's default). Cloudflare Pages serves ./dist as-is.
export default defineConfig({
  site: 'https://amjulian.com',
  build: { inlineStylesheets: 'always' },
});
