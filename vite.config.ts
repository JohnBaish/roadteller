import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { SOURCES, writePageData } from './scripts/pageData.ts';

// The page's data files (scripts/pageData.ts), made from data/ before every build and dev start, into public/data.
function roadtellerData(): Plugin {
  return {
    name: 'roadteller-data',
    buildStart() {
      for (const f of SOURCES) this.addWatchFile(f);
      const ix = writePageData(process.cwd());
      console.log(`page data: ${ix.councils.length} council areas, ${ix.squares.length} squares`);
    },
  };
}


// Each build's own name (its time), built into the page and written to /build.json, so a page
// left open can tell a newer build is out (src/lib/newBuild.ts).
const BUILD = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
function buildStamp(): Plugin {
  return {
    name: 'build-stamp',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'build.json', source: JSON.stringify({ build: BUILD }) });
    },
  };
}

export default defineConfig({
  define: { __BUILD__: JSON.stringify(BUILD) },
  plugins: [react(), roadtellerData(), buildStamp()],
  build: { outDir: 'dist' },
});
