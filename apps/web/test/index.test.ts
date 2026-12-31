import { exports } from 'cloudflare:workers';
import { expect, it, vi } from 'vite-plus/test';

import { docLinks } from '../src/config/docs.ts';
import { parseRange, serveMedia } from '../src/lib/media.ts';
import { formatStars } from '../src/lib/stars.ts';

const get = (path: string): Promise<Response> =>
  exports.default.fetch(`https://example.com${path}`);

/** An assets layer that ignores ranges and always sends the whole file. */
const assets = {
  fetch: async () => new Response('0123456789'),
};

const media = (range?: string): Promise<Response> =>
  serveMedia(
    new Request('https://example.com/a.mp4', {
      headers: range ? { Range: range } : {},
    }),
    assets,
  );

it('serves the home page without GitHub, then with its stars', async () => {
  vi.useFakeTimers({ toFake: ['Date'] });
  const github = vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('offline'));
  const offline = await get('/');
  expect(offline.status).toBe(200);
  expect(await offline.text()).not.toContain('class="stars"');

  // Asked again after a minute. Everyone who comes before the answer gets it too.
  vi.advanceTimersByTime(61_000);
  github.mockImplementation(async () => Response.json({ stargazers_count: 1234 }));
  for (const response of await Promise.all([get('/'), get('/')])) {
    expect(await response.text()).toContain('1.2k');
  }
  // After that, not for an hour.
  const asked = github.mock.calls.length;
  expect(await (await get('/')).text()).toContain('1.2k');
  expect(github).toHaveBeenCalledTimes(asked);

  github.mockRestore();
  vi.useRealTimers();
});

it('shortens the number of stars', () => {
  expect([0, 258, 1234, 14_000].map(formatStars)).toEqual(['0', '258', '1.2k', '14k']);
});

it('serves the home page', async () => {
  const response = await get('/');
  const html = await response.text();
  expect(response.status).toBe(200);
  expect(html).toContain('<!doctype html>');
  expect(html).toContain('content="https://example.com/og.png"');
  expect(html).toContain('data-copy="npm install morphlet"');
  expect(html).toContain('href="/docs/getting-started"');
  expect(html).toContain('href="https://github.com/rit3zh/morphlet"');
});

it('serves every page in the docs rail, marked as current', async () => {
  for (const { href, title } of docLinks) {
    const response = await get(href);
    const html = await response.text();
    expect(response.status, href).toBe(200);
    expect(html).toContain(`<h1 id="top">${title}</h1>`);
    expect(html).toContain(`href="${href}" aria-current="page"`);
  }
});

it('lists the headings of every page next to it', async () => {
  for (const { href } of docLinks) {
    const html = await (await get(href)).text();
    const ids = [...html.matchAll(/<h[12] id="([^"]+)"/g)].map(([, id]) => id);
    const listed = [...html.matchAll(/<a href="#([^"]+)"/g)].map(([, id]) => id);
    expect(ids.length, href).toBeGreaterThan(1);
    expect(new Set(ids).size, href).toBe(ids.length);
    expect(listed, href).toEqual(ids);
    expect(html, href).not.toContain('<h2>');
  }
});

it('only links to pages that exist', async () => {
  const links = new Set<string>();
  for (const { href } of docLinks) {
    const html = await (await get(href)).text();
    for (const [, link] of html.matchAll(/href="(\/(?:docs[^"]*)?)"/g)) {
      if (link) {
        links.add(link);
      }
    }
  }
  for (const link of links) {
    expect((await get(link)).status, link).toBe(200);
  }
});

it('paints a docs page with its recording already in place', async () => {
  const html = await (await get('/docs')).text();
  expect(html).toContain('src="data:image/avif;base64,');
});

it('answers unknown paths with a 404 page', async () => {
  const response = await get('/nope');
  expect(response.status).toBe(404);
  expect(await response.text()).toContain('no page here');
});

it('sends recordings to the assets layer, not to a page', async () => {
  const response = await get('/assets/missing.av1-abc123.mp4');
  expect(await response.text()).not.toContain('no page here');
});

it('cuts ranges out of a recording for Safari', async () => {
  const response = await media('bytes=2-4');
  expect(response.status).toBe(206);
  expect(response.headers.get('Content-Range')).toBe('bytes 2-4/10');
  expect(await response.text()).toBe('234');

  expect((await media()).status).toBe(200);
  expect((await media('bytes=10-')).status).toBe(416);
});

it('reads open and suffix ranges', () => {
  expect(parseRange('bytes=4-', 10)).toEqual({ start: 4, end: 9 });
  expect(parseRange('bytes=-3', 10)).toEqual({ start: 7, end: 9 });
  expect(parseRange('bytes=0-99', 10)).toEqual({ start: 0, end: 9 });
  expect(parseRange('bytes=0-1,3-4', 10)).toBeUndefined();
});
