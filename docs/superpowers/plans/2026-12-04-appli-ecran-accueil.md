# Appli écran d'accueil — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The game installs from Safari to the iPhone home screen. It opens full screen, works offline, keeps its save, and updates itself. It is hosted on GitHub Pages (toine25/ile).

**Architecture:** A web app manifest, icons and a service worker are added next to the existing `dist/index.html` + `dist/game.js`. A small `src/app/pwa.js` registers the worker, asks for persistent storage and announces updates. A `scripts/pages.mjs` builds and force-pushes `dist/` to the `gh-pages` branch, and the source goes to `main`.

**Tech Stack:** esbuild (build.mjs), vitest, Playwright Chromium (icons rendering, offline smoke), git.

**Spec:** `docs/superpowers/specs/2026-12-04-appli-ecran-accueil-design.md`

## Global Constraints
- App name « Île ».
- Icon: an island with a palm on a turquoise sea, at 180, 192 and 512 px.
- Manifest: `display: "fullscreen"`, `start_url: "./"`, `scope: "./"`, `background_color` and `theme_color` `#0b4f8a` (the page background).
- `<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">` and `apple-mobile-web-app-title` « Île ».
- A new version applies at the next launch with the toast « Mise à jour installée ». The worker must never keep serving an old version once a new `sw.js` is published.
- No service worker inside the claude.ai artifact frame (framed page) or on a non-secure origin. The artifact keeps working as today.
- Hosting: public repo `toine25/ile`. `main` = source, `gh-pages` = built game plus `.nojekyll`. Site `https://toine25.github.io/ile/`.
- No personal data in pushed files or commits (commit author stays « Claude <noreply@anthropic.com> »).
- The existing 210 vitest tests and the 4 smoke variants must still pass.

## Review Focus
- Relaunch after a deploy: the new `game.js` is served, never a mix of old `index.html` and new `game.js`. Covered by keeping one cache per version, always fetched together (Task 2 test `precache list holds page, code, manifest, icons`).
- Offline launch from the home screen with the Google Fonts unreachable: the game starts on the fallback font. Covered by the offline smoke check (Task 2).
- Storage refused (private mode): pwa.js must not throw. Covered by `NOSTORAGE=1` smoke (Task 2 Step 6).
- Opened inside the claude.ai frame: no worker registers. Covered by `shouldRegister` tests (Task 2).
- Portrait launch from the icon: the game still turns itself (existing smoke `iPhone 13`).

---

### Task 1: Icons, manifest and page head

**Files:**
- Create: `scripts/icons.mjs`, which renders `public/icon-180.png`, `public/icon-192.png` and `public/icon-512.png` (committed) from one SVG via Playwright `page.screenshot`.
- Create: `public/manifest.webmanifest`
- Modify: `index.html` (head: manifest link, apple-touch-icon → `icon-180.png`, status-bar style, app title, theme-color)
- Modify: `build.mjs`, which copies every file of `public/` into `dist/`.
- Test: `tests/app.test.js`

**Interfaces:**
- Produces: `dist/manifest.webmanifest`, `dist/icon-180.png`, `dist/icon-192.png`, `dist/icon-512.png`.

- [ ] **Step 1: Write the failing tests** in `tests/app.test.js`:
  - `manifest says Île, full screen, from ./`: parses the JSON and checks `name === 'Île'`, `display === 'fullscreen'`, `start_url === './'`, `scope === './'`, `background_color === '#0b4f8a'`. It has icons with sizes `192x192` and `512x512`, type `image/png`, and each listed file exists in `public/`.
  - `icons are PNGs of the stated size`: for 180, 192 and 512, the file starts with the PNG signature, and the IHDR width and height (bytes 16–23, big-endian) equal the size.
  - `page head links the app`: `index.html` contains `rel="manifest" href="manifest.webmanifest"`, `rel="apple-touch-icon" href="icon-180.png"`, `black-translucent`, and `apple-mobile-web-app-title" content="Île"`.
- [ ] **Step 2: Run** `npx vitest run tests/app.test.js`. Expected: FAIL (missing files).
- [ ] **Step 3: Implement** `scripts/icons.mjs` (run once: `node scripts/icons.mjs`), the manifest, the head tags, and the copy of `public/` in `build.mjs`. The icon is full-bleed: no transparency, no rounded corners, because iOS rounds them.
- [ ] **Step 4: Run** `npx vitest run` then `npm run build && ls dist`. Expected: all tests pass, and dist lists the 3 icons and the manifest.
- [ ] **Step 5: Commit** `git add scripts public index.html build.mjs tests/app.test.js && git commit` (message: home-screen icon and manifest).

### Task 2: Offline worker, persistent save, update toast

**Files:**
- Create: `src/app/sw.js`, the worker source. build.mjs writes it to `dist/sw.js` with `VERSION` = the first 10 hex chars of the sha256 of `dist/game.js` + `dist/index.html`.
- Create: `src/app/pwa.js`
- Modify: `src/main.js` (call `startApp` once the HUD toasts exist), `build.mjs`, `tests/smoke.mjs` (content types for `.webmanifest`/`.png`, plus an `OFFLINE=1` variant)
- Test: `tests/app.test.js`

**Interfaces:**
- Produces, in `src/app/pwa.js`:
  - `shouldRegister({ framed: boolean, secure: boolean, hasSW: boolean }) → boolean` (true only when not framed, secure and supported).
  - `updateNote(prev: string|null, cur: string) → boolean` (true when prev is set and differs).
  - `startApp({ say(msg, icon, name), version: string, storage }) → void`:
    - registers `sw.js` with `{ updateViaCache: 'none' }` when `shouldRegister` holds;
    - calls `navigator.storage.persist()` if present;
    - reads and writes key `ile.version` in `storage` (guarded, may be null);
    - when `updateNote` holds, calls `say('Mise à jour installée', '✨')`.
- Produces, in `src/app/sw.js`: `PRECACHE = ['./', 'index.html', 'game.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png']`, cache name `ile-<VERSION>`.
- The version reaches `game.js` through esbuild `define: { __BUILD__: JSON.stringify(VERSION_OF_GAME) }`, computed from the bundle of the same build. A per-build string is enough; it does not have to equal the sw VERSION.

- [ ] **Step 1: Write the failing tests:**
  - `shouldRegister`: `{framed:false,secure:true,hasSW:true}` → true; framed → false; insecure → false; no SW → false.
  - `updateNote`: `(null,'a')` → false, `('a','a')` → false, `('a','b')` → true.
  - `precache list holds page, code, manifest, icons`: import `PRECACHE` from `src/app/sw.js` (export it; guard worker-only code behind `typeof self !== 'undefined' && self.registration`), and check it equals the list above.
- [ ] **Step 2: Run** `npx vitest run tests/app.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement the worker:**
  - install: precache into `ile-<VERSION>`, then `skipWaiting()`;
  - activate: delete every other `ile-` cache, then `clients.claim()`;
  - fetch, same origin: cache first, falling back to the network, with navigations answered from `index.html`;
  - fetch, `fonts.googleapis.com` / `fonts.gstatic.com`: stale-while-revalidate into `ile-fonts`;
  - anything else: network.
- [ ] **Step 4: Implement `pwa.js`.** framed = `window.top !== window` inside a try (a throw counts as framed); secure = `isSecureContext`. Then wire it into main.js.
- [ ] **Step 5: Add the `OFFLINE=1` smoke variant:**
  1. load;
  2. wait for `navigator.serviceWorker.controller`, with a reload once if null after `ready`;
  3. `ctx.setOffline(true)`;
  4. reload;
  5. expect `__ile.ready` and no page errors except font fetch failures.
- [ ] **Step 6: Run** `npx vitest run`, `npm run build`, then the 4 smoke variants plus `OFFLINE=1 node tests/smoke.mjs`. Expected: all pass, `SMOKE OK` ×5.
- [ ] **Step 7: Commit** `git add src/app src/main.js build.mjs tests && git commit` (message: offline app, persistent save, update toast).

### Task 3: Publish to GitHub Pages

**Files:**
- Create: `scripts/pages.mjs`. It builds, copies `dist/` into a temp dir, adds `.nojekyll`, then runs `git init`, commit and `git push --force https://github.com/toine25/ile HEAD:gh-pages`.
- Modify: `package.json` (`"pages": "node scripts/pages.mjs"`), `docs/superpowers/plans/2026-12-03-ile.md` (Task 20 summary).

- [ ] **Step 1:** In the project repo, `git remote add origin https://github.com/toine25/ile`, then `git push -u origin main`. Expected: main is on GitHub. Untracked deliverables, `.claude/` and `skills-lock.json` are not pushed.
- [ ] **Step 2:** Run `npm run pages`. Expected: the `gh-pages` branch is on GitHub.
- [ ] **Step 3:** Check that `https://toine25.github.io/ile/` serves index.html, `sw.js` and `manifest.webmanifest` (curl, within a few minutes). If it answers 404, tell the user the Pages setting to turn on (Settings → Pages → Branch `gh-pages` / root), steps for the iPhone.
- [ ] **Step 4:** Republish the claude.ai artifact (index.html, game.js) and commit the plan doc update.
