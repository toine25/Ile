import { build } from 'esbuild';
import { mkdirSync, copyFileSync } from 'node:fs';

mkdirSync('dist', { recursive: true });
await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['safari15'],
  outfile: 'dist/game.js',
  legalComments: 'none',
  logLevel: 'warning',
});
copyFileSync('index.html', 'dist/index.html');
console.log('built dist/index.html + dist/game.js');
