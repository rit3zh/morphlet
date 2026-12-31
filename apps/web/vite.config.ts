import workersLint from '@cloudflare/oxlint-config/vite-plus';
import { cloudflare } from '@cloudflare/vite-plugin';
import { defineConfig } from 'vite-plus';

import { clientPlugin } from './scripts/client-plugin.ts';

export default defineConfig({
  plugins: [clientPlugin(), cloudflare()],
  fmt: { useTabs: false, tabWidth: 2, singleQuote: true },
  lint: {
    extends: [workersLint],
    env: workersLint.env,
    ignorePatterns: workersLint.ignorePatterns,
    options: { typeAware: true, typeCheck: true },
    overrides: [
      {
        // `import * as entrypoint` lets defineConfig infer the Worker's types.
        // cf only reads the entrypoint's path and doesn't load the module.
        files: ['cloudflare.config.ts'],
        rules: { 'import/no-namespace': 'off' },
      },
      {
        // The pages are Hono JSX, which takes HTML's own names, such as `class`.
        files: ['src/**/*.tsx'],
        rules: { 'react/no-unknown-property': 'off' },
      },
      {
        // Command-line scripts report to the terminal.
        files: ['scripts/**'],
        rules: { 'no-console': 'off' },
      },
      {
        // Workers Logs captures console output from the Worker.
        files: ['src/**'],
        rules: {
          'no-console': ['error', { allow: ['log', 'warn', 'error'] }],
        },
      },
    ],
  },
});
