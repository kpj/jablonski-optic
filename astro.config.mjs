import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';

const cnamePath = path.resolve(process.cwd(), 'public', 'CNAME');
const hasCname = fs.existsSync(cnamePath);
const cnameDomain = hasCname ? fs.readFileSync(cnamePath, 'utf-8').trim() : '';

const site =
  process.env.SITE_URL?.trim() ||
  (cnameDomain ? `https://${cnameDomain}` : 'https://kpj.github.io');

const rawBase =
  process.env.BASE_PATH?.trim() ||
  (cnameDomain ? '/' : '/');

// Ensure base always starts with '/' and ends with '/' for consistent joining
const base = rawBase.startsWith('/') ? rawBase : `/${rawBase}`;
const normalizedBase = base.endsWith('/') ? base : `${base}/`;

export default defineConfig({
  site,
  base: normalizedBase,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => {
        const cleanUrl = page.split('?')[0].split('#')[0];
        return !cleanUrl.endsWith('.htm');
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
