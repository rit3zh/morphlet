import { reducedMotion } from './dom.ts';
import { setIcon } from './icons.ts';

/** Switches between light and dark and remembers the choice. */
function startThemeToggle(): void {
  const root = document.documentElement;
  const button = document.querySelector('[data-theme-toggle]');

  button?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';

    function apply(): void {
      root.dataset.theme = next;
    }

    localStorage.setItem('theme', next);
    setIcon(button, next === 'dark');
    if ('startViewTransition' in document && !reducedMotion.matches) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  });
}

export { startThemeToggle };
