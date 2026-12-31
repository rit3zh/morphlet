import { setIcon } from './icons.ts';

/**
 * The rail stays on the page while the article next to it changes. This moves its highlight to a
 * page, and unfolds the section that page is in.
 */
function showInRail(pathname: string): void {
  for (const section of document.querySelectorAll<HTMLElement>('.rail > li')) {
    const links = [...section.querySelectorAll('.fold a')];
    const index = links.findIndex((link) => link.getAttribute('href') === pathname);

    for (const [at, link] of links.entries()) {
      if (at === index) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    }
    if (index !== -1) {
      section.style.setProperty('--at', String(index));
    }
    section.classList.toggle('open', index !== -1);
    setIcon(section, index !== -1 || section.matches(':has(.rail-section:hover)'));
  }
}

/** A section's icon opens with the section, and when it's pointed at. */
function startRail(): void {
  for (const section of document.querySelectorAll<HTMLElement>('.rail > li')) {
    const link = section.querySelector('.rail-section');
    const isOpen = (): boolean => section.classList.contains('open');
    for (const event of ['pointerenter', 'focus']) {
      link?.addEventListener(event, () => setIcon(section, true));
    }
    for (const event of ['pointerleave', 'blur']) {
      link?.addEventListener(event, () => setIcon(section, isOpen()));
    }
  }
}

export { showInRail, startRail };
