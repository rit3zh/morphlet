import type { TGlyphName } from './glyphs.ts';

interface IDocLink {
  title: string;
  href: string;
}

interface IDocSection {
  title: string;
  icon: TGlyphName;
  pages: Array<IDocLink>;
}

/** The docs rail, top to bottom. The pager walks the pages in this order. */
const docSections: Array<IDocSection> = [
  {
    title: 'Begin',
    icon: 'box',
    pages: [
      { title: 'Overview', href: '/docs' },
      { title: 'Getting Started', href: '/docs/getting-started' },
    ],
  },
  {
    title: 'Components',
    icon: 'tray',
    pages: [
      { title: 'Trigger', href: '/docs/trigger' },
      { title: 'Views', href: '/docs/views' },
      { title: 'Title', href: '/docs/title' },
      { title: 'Morph', href: '/docs/morph' },
    ],
  },
  {
    title: 'Guides',
    icon: 'compass',
    pages: [
      { title: 'Stacking', href: '/docs/stacking' },
      { title: 'Full Screen', href: '/docs/full-screen' },
      { title: 'Keyboard', href: '/docs/keyboard' },
      { title: 'Dragging', href: '/docs/dragging' },
      { title: 'Springs', href: '/docs/springs' },
    ],
  },
  {
    title: 'Reference',
    icon: 'book',
    pages: [
      { title: 'Props', href: '/docs/props' },
      { title: 'useTray', href: '/docs/use-tray' },
    ],
  },
];

const docLinks = docSections.flatMap((section) => section.pages);

export { docLinks, docSections };
export type { IDocSection };
