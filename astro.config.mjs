// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://ms-shop-3bc.pages.dev',
  trailingSlash: 'always',
  integrations: [
    icon({
      include: { 'simple-icons': ['line', 'googlemaps', 'instagram', 'x'] },
    }),
  ],
});
