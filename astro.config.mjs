import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

const SITE_URL = process.env.SITE_URL || 'https://2027vpntop.click';

export default defineConfig({
  site: SITE_URL,
  integrations: [
    mdx(),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
