import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Copies each `.d.ts` file in `dist` to a `.d.cts` one for CommonJS apps. The
 * types axios ships for `import` and for `require` aren't assignable to each
 * other, so ours have to load the same ones as the app.
 */
const dist = fileURLToPath(new URL('../dist/', import.meta.url));

for (const file of readdirSync(dist, { recursive: true })) {
  if (!file.endsWith('.d.ts')) {
    continue;
  }
  const types = readFileSync(join(dist, file), 'utf8');
  writeFileSync(
    join(dist, file.replace(/\.d\.ts$/, '.d.cts')),
    types.replace(/(from '\.[^']*)\.js'/g, "$1.cjs'"),
  );
}
