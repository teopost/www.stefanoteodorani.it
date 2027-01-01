import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { headingLinks } from './src/lib/heading-links.ts';
import { SITE } from './src/site.ts';

export default defineConfig({
  site: SITE.url,
  integrations: [sitemap()],
  markdown: {
    processor: satteri({ hastPlugins: headingLinks }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: 'light-dark()',
    },
  },
});
