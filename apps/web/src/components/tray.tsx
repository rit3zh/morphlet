import { Command } from './code.tsx';
import { Icon } from './icon.tsx';

/**
 * What Morphlet does, on a web page: the button is the tray. One card holds both, and its size,
 * corners and title spring from one to the other, and the arrow turns into the ×. `client/tray.ts` opens and closes it.
 */
function Tray() {
  return (
    <div class="tray invert" data-tray>
      <div class="tray-card">
        <button type="button" class="tray-trigger" aria-expanded="false" aria-controls="tray">
          <span class="sr">Get started</span>
        </button>
        <span class="tray-title" aria-hidden="true">
          Get started
        </span>
        <div class="tray-content" id="tray" role="dialog" aria-label="Get started" inert>
          <button type="button" class="tray-close" aria-label="Close" />
          <Command command="npm install morphlet" />
          <a href="/docs/getting-started" class="pill" data-hover-icon>
            <Icon name="book" />
            Read the docs
          </a>
        </div>
        <span class="tray-mark">
          <Icon name="open" />
        </span>
      </div>
    </div>
  );
}

export { Tray };
