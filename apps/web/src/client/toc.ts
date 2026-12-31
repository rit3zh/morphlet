import { reducedMotion } from './dom.ts';

/** A heading is the current one once it's this far from the top of the window. */
const LINE = 140;

/** Follows the reader through “On this page”. Returns a function that stops following. */
function startToc(): () => void {
  const toc = document.querySelector<HTMLElement>('.toc');
  if (!toc) {
    return () => undefined;
  }
  const list = toc;
  const links = [...toc.querySelectorAll('a')];
  const targets = links.map((link) => document.querySelector(link.hash));
  const listening = new AbortController();
  const { signal } = listening;
  let current = 0;
  let frame = 0;
  // Near the end of a page a heading can't reach the top. If it was asked for, it counts anyway.
  let chosen = targets.findIndex((target) => target && `#${target.id}` === location.hash);

  function show(index: number): void {
    if (index === current) {
      return;
    }
    links[current]?.removeAttribute('aria-current');
    links[index]?.setAttribute('aria-current', 'location');
    list.classList.toggle('up', index < current);
    list.style.setProperty('--at', String(index));
    current = index;
  }

  function track(): void {
    if (chosen !== -1) {
      show(chosen);
      return;
    }
    // Over the last screen the line moves down, so every heading gets its turn before the end.
    const end = document.documentElement.scrollHeight - innerHeight;
    const range = Math.min(innerHeight - LINE, end);
    const progress = range > 0 ? Math.max(0, 1 - (end - scrollY) / range) : 0;
    const line = LINE + progress * (innerHeight - LINE);
    show(
      Math.max(
        0,
        targets.findLastIndex((target) => target && target.getBoundingClientRect().top <= line),
      ),
    );
  }

  function release(): void {
    chosen = -1;
  }

  addEventListener(
    'scroll',
    () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(track);
    },
    { passive: true, signal },
  );
  for (const event of ['wheel', 'touchmove', 'keydown', 'pointerdown', 'popstate']) {
    addEventListener(event, release, { passive: true, signal });
  }
  for (const [index, link] of links.entries()) {
    link.addEventListener('click', () => {
      chosen = index;
      show(index);
    });
  }
  track();

  return () => {
    cancelAnimationFrame(frame);
    listening.abort();
  };
}

/** Scrolls to a heading by its `#id`, and moves the keyboard there too. */
function scrollToHeading(hash: string, smooth: boolean): boolean {
  const target = hash && document.querySelector<HTMLElement>(`#${CSS.escape(hash.slice(1))}`);
  if (!target) {
    return false;
  }
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: smooth && !reducedMotion.matches ? 'smooth' : 'instant' });
  return true;
}

export { scrollToHeading, startToc };
