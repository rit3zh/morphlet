import { raw } from 'hono/html';
import type { Child } from 'hono/jsx';
import client from 'virtual:client';

import { site } from '../config/site.ts';
import inter from '../fonts/inter.woff2?url';
import styles from '../styles/site.css?inline';
import { Icon } from './icon.tsx';

/** Link previews need full URLs. The Worker puts the address of the request here. */
const ORIGIN = '%ORIGIN%';

// Apple devices have San Francisco and never download this.
const fontFace = `@font-face{font-family:Inter;src:url(${inter}) format("woff2");font-weight:100 900;font-display:swap}`;

/** Runs before anything paints, so a saved theme never flashes the other one. */
const theme = `document.documentElement.dataset.theme=localStorage.getItem("theme")??(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light")`;

/** The page is sent with a sun. This makes it a moon before the first paint, if it's dark. */
const themeIcon = `if(document.documentElement.dataset.theme==="dark"){const p=document.querySelector("[data-theme-toggle] path");p.setAttribute("d",p.dataset.on)}`;

/**
 * Browsers that can will open a page ahead of the click, once its link is pointed at. From one docs
 * page to another the browser script does that itself. See `client/router.ts`.
 */
const speculation = JSON.stringify({
  prerender: [
    {
      where: {
        and: [
          { href_matches: '/*' },
          { not: { selector_matches: ':root:has(.docs) a[href^="/docs"]' } },
        ],
      },
      eagerness: 'moderate',
    },
  ],
});

interface ILayoutProps {
  title: string;
  description?: string;
  /** Leaves only the theme button in the header. For a page that has the links itself. */
  bare?: boolean;
  children: Child;
}

/** The document. Styles and scripts are inline: one request is enough to paint a page. */
function Layout({ title, description = site.description, bare = false, children }: ILayoutProps) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={`${ORIGIN}/og.png`} />
        <meta property="og:image:width" content="2400" />
        <meta property="og:image:height" content="1260" />
        <meta
          property="og:image:alt"
          content="The Morphlet logo: a small button above the tray it grows into."
        />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script>{raw(theme)}</script>
        <style>{raw(fontFace + styles)}</style>
      </head>
      <body>
        <header class="bar">
          {!bare && (
            <a href="/" class="brand">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <rect x="6" y="2.5" width="8" height="3.5" rx="1.75" />
                <rect x="1.5" y="8.5" width="17" height="9" rx="4" />
              </svg>
              {site.name}
            </a>
          )}
          <nav aria-label="Site">
            {!bare && <a href="/docs">Docs</a>}
            {!bare && <a href={site.repo}>GitHub</a>}
            <button type="button" data-theme-toggle aria-label="Switch theme">
              <Icon name="theme" />
            </button>
            <script>{raw(themeIcon)}</script>
          </nav>
        </header>
        {children}
        <script type="speculationrules">{raw(speculation)}</script>
        <script type="module">{raw(client.replaceAll('</script', String.raw`<\/script`))}</script>
      </body>
    </html>
  );
}

export { Layout, ORIGIN };
