import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        reel: resolve(__dirname, 'reel.html'),
        reel2: resolve(__dirname, 'reel2.html'),
        sunsetVows: resolve(__dirname, 'sunset-vows.html'),
      },
    },
  },
});
