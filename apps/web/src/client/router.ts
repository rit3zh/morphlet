import { get } from './dom.ts';
import { showInRail } from './rail.ts';
import { scrollToHeading } from './toc.ts';

/** The longest to wait for the first frame of a page's recording before showing the page. */
const DECODE_LIMIT = 120;

const pages = new Map<string, Promise<string>>();
/** Where each history entry was scrolled to when it was left. */
const positions = new Map<string, number>();

function isDocs(url: URL): boolean {
  return (
    url.origin === location.origin &&
    (url.pathname === '/docs' || url.pathname.startsWith('/docs/'))
  );
}

async function request(pathname: string): Promise<string> {
  const response = await fetch(pathname);
  if (!response.ok) {
    throw new Error(`${pathname} answered ${response.status}`);
  }
  return response.text();
}

/** Fetches a page once and keeps it. One that failed is asked for again next time. */
function load(pathname: string): Promise<string> {
  let page = pages.get(pathname);
  if (!page) {
    page = request(pathname);
    pages.set(pathname, page);
    page.catch(() => pages.delete(pathname));
  }
  return page;
}

/** Decodes the visible pictures of an article that isn't on the page yet, so it arrives whole. */
async function decode(article: ParentNode): Promise<void> {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  const images = [...article.querySelectorAll<HTMLImageElement>(`:not(.on-${theme}) > img`)];
  await Promise.race([
    Promise.allSettled(images.map((image) => image.decode())),
    new Promise((resolve) => {
      setTimeout(resolve, DECODE_LIMIT);
    }),
  ]);
}

/** The link to a docs page that an event happened in, if it was one. */
function linkFrom(event: Event): HTMLAnchorElement | undefined {
  const path = event.composedPath();
  const link = [...document.querySelectorAll('a')].find((candidate) => path.includes(candidate));
  return link && !link.target && !link.download && isDocs(new URL(link.href)) ? link : undefined;
}

function entryKey(): string {
  const state: unknown = history.state;
  return typeof state === 'string' ? state : '';
}

/**
 * Moves between docs pages without loading a new document. Only the article and its contents list
 * are replaced: the header and the rail are the same elements before and after, so they can't
 * flicker. If anything goes wrong the browser opens the page itself.
 */
function startRouter(mount: () => () => void): void {
  let unmount = mount();
  if (!document.querySelector('.docs')) {
    return;
  }

  let shown = location.pathname;
  let entry = entryKey();
  let latest = 0;
  const status = document.createElement('p');
  status.className = 'sr';
  status.role = 'status';
  document.body.append(status);

  function swap(next: Document, article: HTMLElement): void {
    const old = get(document, '.docs > main');
    const hadFocus = old.contains(document.activeElement);

    unmount();
    old.replaceWith(article);
    get(document, '.docs > .toc').replaceWith(document.adoptNode(get(next, '.docs > .toc')));
    get(document, '.menu summary span').textContent = get(next, '.menu summary span').textContent;
    get<HTMLDetailsElement>(document, '.menu').open = false;
    document.title = next.title;
    status.textContent = next.title;
    if (hadFocus) {
      const heading = get(article, 'h1');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }

  /** `top` is where to scroll to when going back or forward. A new visit starts at the top. */
  async function show(url: URL, top?: number): Promise<void> {
    latest += 1;
    const visit = latest;
    showInRail(url.pathname);

    const html = await load(url.pathname);
    const next = new DOMParser().parseFromString(html, 'text/html');
    const article = document.adoptNode(get(next, '.docs > main'));
    await decode(article);
    // Another link was followed in the meantime.
    if (visit !== latest) {
      return;
    }

    swap(next, article);
    shown = url.pathname;
    if (top !== undefined || !scrollToHeading(url.hash, false)) {
      scrollTo({ top: top ?? 0, behavior: 'instant' });
    }
    unmount = mount();
  }

  function push(url: URL): void {
    positions.set(entry, scrollY);
    entry = Math.random().toString(36).slice(2);
    history.pushState(entry, '', url);
  }

  document.addEventListener('click', (event) => {
    const link = linkFrom(event);
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (!link || event.defaultPrevented || event.button !== 0 || modified) {
      return;
    }
    event.preventDefault();

    const url = new URL(link.href);
    if (url.href !== location.href) {
      push(url);
    }
    if (url.pathname !== shown) {
      show(url).catch(() => location.assign(url));
      return;
    }
    // Already here. This also calls off a page that is still on its way.
    latest += 1;
    showInRail(shown);
    get<HTMLDetailsElement>(document, '.menu').open = false;
    if (!scrollToHeading(url.hash, true)) {
      scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  addEventListener('popstate', () => {
    const url = new URL(location.href);
    positions.set(entry, scrollY);
    entry = entryKey();
    const top = positions.get(entry);
    if (url.pathname !== shown) {
      show(url, top ?? 0).catch(() => location.reload());
      return;
    }
    latest += 1;
    showInRail(shown);
    if (top !== undefined) {
      scrollTo({ top, behavior: 'instant' });
    }
  });

  // Pointing at a link is a good sign it's about to be followed.
  for (const event of ['pointerover', 'focusin', 'touchstart']) {
    document.addEventListener(
      event,
      (hint) => {
        const link = linkFrom(hint);
        if (link && link.pathname !== shown) {
          load(link.pathname).catch(() => undefined);
        }
      },
      { passive: true },
    );
  }

  // The browser restores the scroll position when it loads a page. In between, `show` does.
  addEventListener('pagehide', () => {
    history.scrollRestoration = 'auto';
  });
  addEventListener('pageshow', () => {
    history.scrollRestoration = 'manual';
  });
}

export { startRouter };
