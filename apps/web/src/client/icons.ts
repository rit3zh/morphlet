import { createMorph } from 'morphicons/dom';
import type { Morph } from 'morphicons/dom';

import { get } from './dom.ts';

interface IIcon {
  morph: Morph;
  on: boolean;
}

const icons = new WeakMap<SVGPathElement, IIcon>();

/** Morphs the icon inside an element into one of its two shapes. See `config/glyphs.ts`. */
function setIcon(root: ParentNode, on: boolean): void {
  const path = get<SVGPathElement>(root, '.icon path');
  let icon = icons.get(path);
  if (!icon) {
    const drawn = path.getAttribute('d') ?? '';
    icon = {
      morph: createMorph(path, drawn, { reducedMotion: 'user' }),
      on: drawn === path.dataset.on,
    };
    icons.set(path, icon);
  }
  if (icon.on !== on) {
    icon.on = on;
    icon.morph.morphTo((on ? path.dataset.on : path.dataset.off) ?? '', 'smooth');
  }
}

export { setIcon };
