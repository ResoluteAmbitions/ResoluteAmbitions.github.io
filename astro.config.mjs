import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://resoluteambitions.com',
  trailingSlash: 'never',
  redirects: {
    '/about': '/our-story',
    '/programs': '/',
    // How It Works is hidden for now (src/pages/_how-it-works.astro).
    '/how-it-works': '/',
    '/donate': '/give',
  },
  build: {
    format: 'file',
  },
});
