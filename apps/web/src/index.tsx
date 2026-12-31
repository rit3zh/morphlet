import { env } from 'cloudflare:workers';
import { Hono } from 'hono';

import { ORIGIN } from './components/layout.tsx';
import { serveMedia } from './lib/media.ts';
import { getStars } from './lib/stars.ts';
import { GettingStartedPage, OverviewPage } from './pages/docs/begin.tsx';
import { MorphPage, TitlePage, TriggerPage, ViewsPage } from './pages/docs/components.tsx';
import {
  DraggingPage,
  FullScreenPage,
  KeyboardPage,
  SpringsPage,
  StackingPage,
} from './pages/docs/guides.tsx';
import { PropsPage, UseTrayPage } from './pages/docs/reference.tsx';
import { HomePage } from './pages/home.tsx';
import { NotFoundPage } from './pages/not-found.tsx';

/** What rendering a page's JSX gives. */
type Page = ReturnType<typeof HomePage>;

const pages: Record<string, () => Page> = {
  '/docs': () => <OverviewPage />,
  '/docs/getting-started': () => <GettingStartedPage />,
  '/docs/trigger': () => <TriggerPage />,
  '/docs/views': () => <ViewsPage />,
  '/docs/title': () => <TitlePage />,
  '/docs/morph': () => <MorphPage />,
  '/docs/stacking': () => <StackingPage />,
  '/docs/full-screen': () => <FullScreenPage />,
  '/docs/keyboard': () => <KeyboardPage />,
  '/docs/dragging': () => <DraggingPage />,
  '/docs/springs': () => <SpringsPage />,
  '/docs/props': () => <PropsPage />,
  '/docs/use-tray': () => <UseTrayPage />,
};

/** Pages are the same for everyone, so each is rendered once and kept. */
const rendered = new Map<string, string>();

function render(path: string, page: () => Page, url: string): string {
  let html = rendered.get(path);
  if (html === undefined) {
    html = `<!doctype html>${String(page())}`;
    rendered.set(path, html);
  }
  return html.replaceAll(ORIGIN, new URL(url).origin);
}

const app = new Hono();

app.use(async (c, next) => {
  await next();
  c.header('X-Content-Type-Options', 'nosniff');
  c.header('Referrer-Policy', 'strict-origin-when-cross-origin');
});

app.get('/', async (c) => {
  const stars = await getStars((work) => c.executionCtx.waitUntil(work));
  return c.html(render(`/ ${stars}`, () => <HomePage stars={stars} />, c.req.url));
});
for (const [path, page] of Object.entries(pages)) {
  app.get(path, (c) => c.html(render(path, page, c.req.url)));
}
app.get('/docs/', (c) => c.redirect('/docs', 301));
app.get(String.raw`/assets/:file{.+\.mp4}`, (c) => serveMedia(c.req.raw, env.ASSETS));
app.notFound((c) =>
  c.html(
    render('404', () => <NotFoundPage />, c.req.url),
    404,
  ),
);

export default app;
