// Keeping a page that was left open up to date. Every rebuild (after each new set of figures)
// renames the files the page loads, so a page opened before it (a tab Safari brings back, or a
// Home Screen app returned to) would show the older figures, then fail to load anything more.
// So the page reloads when a newer build is out: checked whenever it comes back into view, and
// when a file it asks for isn't there. Where you were is kept (the address after "#", and the
// choices kept on the device). At most one reload for each new build, so a file genuinely
// missing from a new build can't set off a loop: then the usual message shows.
// From Refueller (src/lib/newBuild.ts), November 30th 2026.

declare const __BUILD__: string;

const RELOADED = 'roadteller.reloadedFor';

async function latestBuild(): Promise<string | null> {
  try {
    const res = await fetch('/build.json', { cache: 'no-store' });
    if (!res.ok) return null;
    const v = ((await res.json()) as { build?: unknown }).build;
    return typeof v === 'string' ? v : null;
  } catch {
    return null;
  }
}

let checking: Promise<boolean> | null = null;

/** True (and the page reloading) when a newer build than this page's is out. */
export function reloadIfNewer(): Promise<boolean> {
  checking ??= (async () => {
    const latest = await latestBuild();
    if (!latest || latest === __BUILD__) return false;
    try {
      if (sessionStorage.getItem(RELOADED) === latest) return false;
      sessionStorage.setItem(RELOADED, latest);
    } catch {
      return false; // without a way to remember, don't risk reloading over and over
    }
    // (globalThis, as the check scripts read this file outside a browser)
    (globalThis as unknown as { location: { reload(): void } }).location.reload();
    return true;
  })().finally(() => {
    setTimeout(() => (checking = null), 30_000);
  });
  return checking;
}
