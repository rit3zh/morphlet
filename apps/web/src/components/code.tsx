import { raw } from 'hono/html';
import { highlight } from 'sugar-high';

import { Icon } from './icon.tsx';

function CopyButton({ value }: { value: string }) {
  return (
    <button type="button" class="copy" data-copy={value} aria-label="Copy">
      <Icon name="copy" />
    </button>
  );
}

function Code({ code, lang = 'tsx' }: { code: string; lang?: 'tsx' | 'sh' }) {
  const source = code.trim();
  return (
    <div class="code">
      <pre tabindex={0}>
        <code>{lang === 'tsx' ? raw(highlight(source)) : source}</code>
      </pre>
      <CopyButton value={source} />
    </div>
  );
}

/** A shell command in a capsule, with a button that copies it. */
function Command({ command }: { command: string }) {
  return (
    <div class="command">
      <code>{command}</code>
      <CopyButton value={command} />
    </div>
  );
}

export { Code, Command };
