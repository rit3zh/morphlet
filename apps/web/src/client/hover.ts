import { setIcon } from './icons.ts';

/** Links whose icon morphs into its other shape while they're pointed at or focused. */
function startHoverIcons(): void {
  for (const link of document.querySelectorAll<HTMLElement>('[data-hover-icon]')) {
    for (const event of ['pointerenter', 'focus']) {
      link.addEventListener(event, () => setIcon(link, true));
    }
    for (const event of ['pointerleave', 'blur']) {
      link.addEventListener(event, () => setIcon(link, false));
    }
  }
}

export { startHoverIcons };
