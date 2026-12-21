import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://move-studio-madeline.pages.dev',
  vite: {
    plugins: [tailwindcss()],
  },
});

