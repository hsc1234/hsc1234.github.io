import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hsc1234.github.io',
  trailingSlash: 'always',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
