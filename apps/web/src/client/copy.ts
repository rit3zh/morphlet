import { setIcon } from './icons.ts';

const COPIED_FOR = 1600;

function startCopyButtons(root: ParentNode): void {
  for (const button of root.querySelectorAll<HTMLElement>('[data-copy]')) {
    let timer = 0;

    function show(copied: boolean): void {
      button.toggleAttribute('data-copied', copied);
      button.setAttribute('aria-label', copied ? 'Copied' : 'Copy');
      setIcon(button, copied);
    }

    function showCopied(): void {
      show(true);
      clearTimeout(timer);
      timer = window.setTimeout(show, COPIED_FOR, false);
    }

    button.addEventListener('click', () => {
      // Refused when the page isn't focused. The text can still be selected by hand.
      navigator.clipboard.writeText(button.dataset.copy ?? '').then(showCopied, () => undefined);
    });
  }
}

export { startCopyButtons };
