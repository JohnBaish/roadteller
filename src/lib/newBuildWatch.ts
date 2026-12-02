// Watching for a newer build (src/lib/newBuild.ts). Kept apart from it because the check scripts,
// which run outside a browser, load newBuild.ts with the page's data code.
import { reloadIfNewer } from './newBuild.ts';

/** Checks whenever the page comes back into view, and when Safari shows it from its memory. */
export function watchForNewBuild() {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void reloadIfNewer();
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) void reloadIfNewer();
  });
}
