import { raw } from 'hono/html';
import type { Child } from 'hono/jsx';

import { docLinks, docSections } from '../config/docs.ts';
import type { IDocSection } from '../config/docs.ts';
import { site } from '../config/site.ts';
import { Icon } from './icon.tsx';
import { Layout } from './layout.tsx';

function RailSection({ section, href }: { section: IDocSection; href: string }) {
  const index = section.pages.findIndex((page) => page.href === href);
  const open = index !== -1;
  return (
    <li class={open ? 'open' : undefined} style={open ? `--at:${index}` : undefined}>
      <a class="rail-section" href={section.pages[0]?.href}>
        <Icon name={section.icon} on={open} />
        {section.title}
      </a>
      <div class="fold">
        <ul>
          {section.pages.map((page) => (
            <li key={page.href}>
              <a href={page.href} aria-current={page.href === href ? 'page' : undefined}>
                {page.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/** One section per topic. The one that holds this page is unfolded. */
function Rail({ href }: { href: string }) {
  return (
    <ul class="rail">
      {docSections.map((section) => (
        <RailSection section={section} href={href} key={section.title} />
      ))}
    </ul>
  );
}

interface IHeading {
  id: string;
  text: string;
}

/** Gives every `<h2>` of an article an id to link to, and lists them. */
function withHeadings(children: Child): { html: string; headings: Array<IHeading> } {
  const headings: Array<IHeading> = [];
  const html = String(<>{children}</>).replaceAll(/<h2>([^<]+)<\/h2>/g, (_, text: string) => {
    const id = text
      .toLowerCase()
      .replaceAll(/[^a-z0-9]+/g, '-')
      .replaceAll(/^-|-$/g, '');
    headings.push({ id, text });
    return `<h2 id="${id}">${text}</h2>`;
  });
  return { html, headings };
}

/** “On this page”: the top of the page, then its headings. */
function Contents({ title, headings }: { title: string; headings: Array<IHeading> }) {
  return (
    <nav class="toc" aria-label="On this page">
      <p>On this page</p>
      <ul style={`--count:${headings.length + 1}`}>
        <li>
          <a href="#top" aria-current="location">
            {title}
          </a>
        </li>
        {headings.map(({ id, text }) => (
          <li key={id}>
            <a href={`#${id}`}>{raw(text)}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

interface IDocsPageProps {
  href: string;
  title: string;
  lead: string;
  children: Child;
}

/**
 * One docs page: the rail, a title and lead, the body, and the pages before and after it. Going to
 * another page replaces `main` and `.toc` and keeps the rest. See `client/router.ts`.
 */
function DocsPage({ href, title, lead, children }: IDocsPageProps) {
  const index = docLinks.findIndex((link) => link.href === href);
  const previous = docLinks[index - 1];
  const next = docLinks[index + 1];
  const { html, headings } = withHeadings(children);

  return (
    <Layout title={`${title} · ${site.name}`} description={lead}>
      <div class="docs">
        <nav class="side" aria-label="Docs">
          <Rail href={href} />
        </nav>
        <details class="menu">
          <summary>
            <span>{title}</span>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="m4 6 4 4 4-4" />
            </svg>
          </summary>
          <nav aria-label="Docs">
            <Rail href={href} />
          </nav>
        </details>
        <main>
          <h1 id="top">{title}</h1>
          <p class="lead">{lead}</p>
          <div class="prose">{raw(html)}</div>
          <nav class="pager" aria-label="Pages">
            {previous && <a href={previous.href}>← {previous.title}</a>}
            {next && (
              <a class="next" href={next.href}>
                {next.title} →
              </a>
            )}
          </nav>
        </main>
        <Contents title={title} headings={headings} />
      </div>
    </Layout>
  );
}

export { DocsPage };
