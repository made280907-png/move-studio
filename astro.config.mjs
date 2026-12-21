import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.SITE_URL || process.env.CF_PAGES_URL || 'https://move-studio-madeline.pages.dev',
  vite: {
    plugins: [tailwindcss()],
  },
});
