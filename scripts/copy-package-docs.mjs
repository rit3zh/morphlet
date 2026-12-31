// Copies the root README and LICENSE into the current package so they ship in
// its npm tarball. The copies are gitignored; edit the ones at the root.
import { copyFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');

for (const file of ['README.md', 'LICENSE']) {
  copyFileSync(join(root, file), join(process.cwd(), file));
}
