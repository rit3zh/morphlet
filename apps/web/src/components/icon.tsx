import { glyphs } from '../config/glyphs.ts';
import type { TGlyphName } from '../config/glyphs.ts';

/** An icon that can morph. Both of its shapes are in the markup, for the browser script to read. */
function Icon({ name, on = false }: { name: TGlyphName; on?: boolean }) {
  const glyph = glyphs[name];
  return (
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={on ? glyph.on : glyph.off} data-off={glyph.off} data-on={glyph.on} />
    </svg>
  );
}

export { Icon };
