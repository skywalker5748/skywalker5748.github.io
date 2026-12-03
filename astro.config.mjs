import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://skywalker5748.github.io',
  output: 'static',
  trailingSlash: 'always',
  redirects: { '/contact': '/#contact' },
});
