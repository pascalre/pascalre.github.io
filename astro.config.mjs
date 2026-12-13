// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Custom domain, served from the root, so no `base` is needed.
  site: 'https://reitermann.dev',
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
