// Removes generated files.
//
//   node scripts/clean.mjs            every workspace
//   node scripts/clean.mjs <dir>      a single workspace
//   node scripts/clean.mjs --deps     also remove node_modules
//
// The example's `ios` and `android` folders are left alone, since they can hold
// local signing setup. Run `bun example generate:native --clean` to regenerate them.
import { existsSync, readdirSync, rmSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';

const OUTPUTS = {
  'packages/morphlet': [
    'lib',
    'coverage',
    'ios/build',
    'ios/generated',
    'android/build',
    'android/generated',
    'android/.cxx',
    'android/.gradle',
  ],
  'apps/example': ['.expo', 'dist', 'ios/build', 'android/build'],
  // Not all of `.cloudflare`: its `state` folder holds local dev data.
  'apps/web': ['.cloudflare/output', 'dist'],
};

const root = resolve(import.meta.dirname, '..');
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { deps: { type: 'boolean', default: false } },
});

const workspaces = ['apps', 'packages'].flatMap((group) =>
  readdirSync(join(root, group), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => `${group}/${entry.name}`)
);

const selected = positionals.length
  ? positionals.map((dir) => relative(root, resolve(dir)))
  : workspaces;

const unknown = selected.filter((dir) => !workspaces.includes(dir));
if (unknown.length) {
  console.error(`Not a workspace: ${unknown.join(', ')}`);
  process.exit(1);
}

const targets = selected.flatMap((dir) => [
  ...(OUTPUTS[dir] ?? []).map((output) => join(root, dir, output)),
  ...(values.deps ? [join(root, dir, 'node_modules')] : []),
]);

if (values.deps && !positionals.length) {
  targets.push(join(root, 'node_modules'));
}

for (const target of targets.filter((path) => existsSync(path))) {
  rmSync(target, { recursive: true, force: true });
  console.log(`removed ${relative(root, target)}`);
}
