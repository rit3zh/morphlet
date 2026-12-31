import { resolve } from 'node:path';

import { build } from 'vite';
import type { Plugin } from 'vite';

const ID = 'virtual:client';
const RESOLVED = `\0${ID}`;

/**
 * `virtual:client` is the browser script, bundled and minified into a string. It's a few kilobytes,
 * so the pages inline it instead of making the first visit wait for another request.
 */
function clientPlugin(): Plugin {
  const directory = resolve(import.meta.dirname, '../src/client');

  return {
    name: 'morphlet-client',
    resolveId: (id) => (id === ID ? RESOLVED : undefined),
    async load(id) {
      if (id !== RESOLVED) {
        return undefined;
      }

      const result = await build({
        configFile: false,
        logLevel: 'warn',
        publicDir: false,
        build: {
          write: false,
          target: 'es2022',
          lib: { entry: resolve(directory, 'main.ts'), formats: ['es'] },
          // What morphicons loads for filled icons. The site only has line icons, so it never does.
          rolldownOptions: { external: [/region\.js$/] },
        },
      });
      const [output] = Array.isArray(result) ? result : [result];
      if (!output || !('output' in output)) {
        throw new Error('The browser script did not build.');
      }
      for (const file of output.output[0].moduleIds) {
        this.addWatchFile(file);
      }
      return `export default ${JSON.stringify(output.output[0].code)}`;
    },
  };
}

export { clientPlugin };
