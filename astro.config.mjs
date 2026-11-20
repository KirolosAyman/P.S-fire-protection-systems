// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// SITE_URL / BASE_PATH are set by the GitHub Actions workflow (see .github/workflows/deploy.yml).
// Project page example: SITE_URL=https://USER.github.io  BASE_PATH=/REPO_NAME
// Custom domain example: SITE_URL=https://example.com    BASE_PATH=/
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // cast: تعارض أنواع بين نسختين من Vite (Astro و Tailwind)، مش مشكلة تشغيل
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
});
