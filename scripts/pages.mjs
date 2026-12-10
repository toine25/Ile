// Publish the game to GitHub Pages: build, then force-push dist/ (with .nojekyll) as the only
// commit of the gh-pages branch of the repository's origin. The site is
// https://<owner>.github.io/<repo>/ — the home-screen app updates itself from there. The Android
// app (android/build/ile.apk, if built) goes along as ile.apk.
//   npm run pages
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim();

run('node', ['build.mjs']);
const origin = run('git', ['remote', 'get-url', 'origin']);
const source = run('git', ['rev-parse', '--short', 'HEAD']);
const dir = mkdtempSync(join(tmpdir(), 'ile-pages-'));
try {
  cpSync('dist', dir, { recursive: true });
  // The Android app, when it has been built (android/build.sh): downloaded from the site to install.
  if (existsSync('android/build/ile.apk')) cpSync('android/build/ile.apk', join(dir, 'ile.apk'));
  writeFileSync(join(dir, '.nojekyll'), '');
  const git = (...a) => run('git', ['-c', 'user.name=Claude', '-c', 'user.email=noreply@anthropic.com', ...a], dir);
  git('init', '-q', '-b', 'gh-pages');
  git('add', '-A');
  git('commit', '-q', '-m', `Game built from ${source}`);
  for (let i = 0; ; i++) {
    try { git('push', '-q', '--force', origin, 'gh-pages'); break; } catch (e) {
      if (i >= 3) throw e;
      execFileSync('sleep', [String(2 ** (i + 1))]);
    }
  }
  const m = origin.match(/github\.com[/:]([^/]+)\/([^/.]+)/);
  console.log(`published gh-pages from ${source}${m ? ` → https://${m[1].toLowerCase()}.github.io/${m[2]}/` : ''}`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
