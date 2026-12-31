import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from './src/index.tsx' with { type: 'cf-worker' };

export default defineConfig({
  worker: {
    name: 'morphlet-web',
    compatibilityDate: '2026-12-17',
    entrypoint,
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.05 },
      issues: { enabled: true },
    },
    assets: {
      // Built recordings go through the Worker, which answers Safari's range requests.
      runWorkerFirst: ['/assets/*.mp4'],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  },
});
