// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages serves this repo at mykyta-g.github.io/Perfume-Website/.
// To deploy at a domain root instead (Cloudflare, a custom domain), set
// base back to '/' — src/lib/url.ts reads this and everything follows.
export default defineConfig({
  site: 'https://mykyta-g.github.io',
  base: '/Perfume-Website',
  trailingSlash: 'always',
});
