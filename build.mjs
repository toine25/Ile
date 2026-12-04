import { build } from 'esbuild';
import { mkdirSync, copyFileSync, readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

// A fingerprint of the files: the game's build id (shown nowhere, it tells an update) and the
// offline service's version (a new one each time the page or the code changes).
const hash = (files) => {
  const h = createHash('sha256');
  for (const f of files) h.update(f).update(readFileSync(f));
  return h.digest('hex').slice(0, 10);
};
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)])).sort();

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
  define: { __BUILD__: JSON.stringify(hash([...walk('src'), 'index.html'])) },
});
copyFileSync('index.html', 'dist/index.html');
// The home-screen app: manifest and icons, then the offline service stamped with this build.
for (const f of readdirSync('public')) copyFileSync(`public/${f}`, `dist/${f}`);
const version = hash(['dist/index.html', 'dist/game.js', ...readdirSync('public').map((f) => `dist/${f}`)]);
writeFileSync('dist/sw.js', readFileSync('src/app/sw.js', 'utf8').replace(/^export /gm, '').replace('__VERSION__', version));
console.log(`built dist/index.html + dist/game.js + sw.js (${version})`);
