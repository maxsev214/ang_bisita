import { defineConfig } from 'vite';

// Project Pages URL: https://maxsev214.github.io/ang_bisita/
const repoBase = '/ang_bisita/';

export default defineConfig({
  // Relative assets also work on Pages; absolute repo base is more reliable for OG/video paths.
  base: process.env.GITHUB_PAGES === 'true' ? repoBase : '/',
  root: '.',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
