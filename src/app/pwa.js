// The home-screen app from inside the game: the offline service (sw.js), a save the phone keeps
// for good, and a word when an update was installed. Inside the claude.ai frame, or on a page that
// is not secure, nothing is registered and the game runs as before.

/** Register the offline service only on the game's own secure page. */
export function shouldRegister({ framed, secure, hasSW }) {
  return !framed && secure && hasSW;
}

/** Say « Mise à jour installée » only when a version was known and it changed. */
export function updateNote(prev, cur) {
  return !!prev && prev !== cur;
}

function isFramed() {
  try { return window.top !== window; } catch { return true; }
}

/** say(msg, icon, name): the HUD toast. version: this build. storage: localStorage or null. */
export function startApp({ say, version, storage }) {
  try {
    const hasSW = typeof navigator !== 'undefined' && 'serviceWorker' in navigator;
    if (shouldRegister({ framed: isFramed(), secure: !!window.isSecureContext, hasSW })) {
      // Look for a new version at each launch and each return to the app: browsers do not always
      // check by themselves, and an app left open on the home screen may never be reloaded.
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
        const check = () => { if (!reg.installing) reg.update().catch(() => {}); };
        check();
        document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
      }).catch(() => {});
    }
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  } catch { /* the game runs without it */ }
  if (!storage) return;
  try {
    const prev = storage.getItem('ile.version');
    if (updateNote(prev, version)) say('Mise à jour installée', '✨');
    if (prev !== version) storage.setItem('ile.version', version);
  } catch { /* storage refused */ }
}
