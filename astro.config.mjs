import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const [owner, repo] = (process.env.GITHUB_REPOSITORY || '').split('/');
const defaultBase = repo && repo.toLowerCase() !== (owner + '.github.io').toLowerCase() ? repo : '';
const base = '/' + (process.env.BASE_PATH ?? defaultBase).replace(/^\/+|\/+$/g, '');

export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || (owner ? 'https://' + owner.toLowerCase() + '.github.io' : 'http://localhost:4321'),
  base,
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  markdown: { remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] },
  devToolbar: { enabled: false }
});
