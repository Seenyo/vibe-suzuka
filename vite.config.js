import { defineConfig } from 'vite';
import { resolve } from 'path';

const appPages = [
  'suzuka',
  'appeal',
  'history',
  'rules',
  'regulations-2026',
  'strategy',
  'operations',
  'timing',
  'trivia',
  'teams',
  'results',
  'oshi',
  'oshi-all',
  'corner-map'
];

const input = {
  index: resolve(__dirname, 'app/index.html')
};

for (const page of appPages) {
  input[page] = resolve(__dirname, `app/pages/${page}.html`);
}

export default defineConfig({
  root: 'app',
  publicDir: 'public',
  resolve: {
    alias: {
      '@data': resolve(__dirname, 'src/data'),
      '@styles': resolve(__dirname, 'app/styles'),
      '@scripts': resolve(__dirname, 'app/scripts')
    }
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input
    }
  }
});
