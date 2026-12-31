import { get, reducedMotion } from './dom.ts';
import { setIcon } from './icons.ts';

/** The button on the home page that turns into a tray. Closes like one too: ×, Escape or outside. */
function startTray(): void {
  const tray = document.querySelector<HTMLElement>('[data-tray]');
  if (!tray) {
    return;
  }
  const root = tray;
  const trigger = get<HTMLButtonElement>(tray, '.tray-trigger');
  const mark = get(tray, '.tray-mark');
  const content = get(tray, '.tray-content');
  const close = get<HTMLButtonElement>(tray, '.tray-close');

  function setOpen(open: boolean): void {
    if (open === root.hasAttribute('data-open')) {
      return;
    }
    root.toggleAttribute('data-open', open);
    setIcon(mark, open);
    trigger.setAttribute('aria-expanded', String(open));
    // The old side can't be focused any more, so the keyboard moves to the new one.
    const hadFocus = root.contains(document.activeElement);
    trigger.inert = open;
    content.inert = !open;
    if (open) {
      close.focus({ preventScroll: true });
      // On a short screen the tray can reach below the fold.
      content.scrollIntoView({
        block: 'nearest',
        behavior: reducedMotion.matches ? 'instant' : 'smooth',
      });
    } else if (hadFocus) {
      trigger.focus({ preventScroll: true });
    }
  }

  trigger.addEventListener('click', () => setOpen(true));
  close.addEventListener('click', () => setOpen(false));
  addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setOpen(false);
    }
  });
  // A click outside, or tabbing past the last button: what comes next is behind the tray.
  for (const event of ['pointerdown', 'focusin']) {
    document.addEventListener(event, (outside) => {
      if (!outside.composedPath().includes(root)) {
        setOpen(false);
      }
    });
  }
}

export { startTray };
