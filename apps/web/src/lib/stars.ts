import { site } from '../config/site.ts';

const HOUR = 60 * 60 * 1000;
/** After GitHub didn't answer, or answered with an error. */
const RETRY = 60 * 1000;
/** The longest anyone waits for the number before getting the page without it. */
const WAIT = 400;

const compact = new Intl.NumberFormat('en', { notation: 'compact' });

let known: string | undefined;
let next = 0;

/** 258, 1.2k, 14k. */
function formatStars(count: number): string {
  return compact.format(count).toLowerCase();
}

function readCount(body: unknown): number | undefined {
  if (typeof body !== 'object' || body === null || !('stargazers_count' in body)) {
    return undefined;
  }
  return typeof body.stargazers_count === 'number' ? body.stargazers_count : undefined;
}

async function ask(): Promise<void> {
  const response = await fetch(site.repo.replace('github.com', 'api.github.com/repos'), {
    // GitHub turns away requests without a user agent.
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'website' },
    signal: AbortSignal.timeout(5000),
    cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 3600, '300-599': 0 } },
  });
  const count = response.ok ? readCount(await response.json()) : undefined;
  if (count === undefined) {
    throw new Error(`GitHub answered ${response.status}`);
  }
  known = formatStars(count);
  next = Date.now() + HOUR;
}

/**
 * How many stars the repository has, or nothing if GitHub hasn't said. It's asked once an hour.
 * Visitors only wait for the answer while there is no number yet. Later ones get the last number
 * while it's updated.
 */
async function getStars(waitUntil: (work: Promise<unknown>) => void): Promise<string | undefined> {
  if (Date.now() >= next) {
    if (known !== undefined) {
      next = Date.now() + RETRY;
    }
    const asked = ask().catch(() => {
      next = Date.now() + RETRY;
    });
    waitUntil(asked);
    if (known === undefined) {
      await Promise.race([
        asked,
        new Promise((resolve) => {
          setTimeout(resolve, WAIT);
        }),
      ]);
    }
  }
  return known;
}

export { formatStars, getStars };
