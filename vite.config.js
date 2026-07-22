import { defineConfig } from 'vite';

// Project Pages URL: https://maxsev214.github.io/ang_bisita/
const repoBase = '/ang_bisita/';
const base = process.env.GITHUB_PAGES === 'true' ? repoBase : '/';

export default defineConfig({
  base,
  root: '.',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  plugins: [
    {
      // Absolute /fonts and /images in CSS are not rewritten by Vite's base —
      // patch them so GitHub Pages project URLs resolve.
      name: 'prefix-public-css-urls',
      apply: 'build',
      generateBundle(_options, bundle) {
        if (base === '/') return;
        for (const chunk of Object.values(bundle)) {
          if (chunk.type !== 'asset' || !chunk.fileName.endsWith('.css')) continue;
          const source = typeof chunk.source === 'string'
            ? chunk.source
            : new TextDecoder().decode(chunk.source);
          chunk.source = source
            .replaceAll('url(/fonts/', `url(${base}fonts/`)
            .replaceAll('url(/images/', `url(${base}images/`);
        }
      },
    },
  ],
});
