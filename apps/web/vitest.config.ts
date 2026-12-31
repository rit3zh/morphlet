import { cloudflareTest } from '@cloudflare/vitest-plugin';
import { defineConfig } from 'vite-plus';

import { clientPlugin } from './scripts/client-plugin.ts';

export default defineConfig({
  plugins: [clientPlugin(), cloudflareTest({ config: true })],
});
