import { Code } from '../../components/code.tsx';
import { DocsPage } from '../../components/docs-page.tsx';
import { Props } from '../../components/table.tsx';
import {
  bodyProps,
  contentProps,
  morphProps,
  rootProps,
  titleProps,
  triggerProps,
  useTrayFields,
  viewProps,
} from './props.ts';

function PropsPage() {
  return (
    <DocsPage href="/docs/props" title="Props" lead="Every component and what it takes.">
      <h2>Tray.Root</h2>
      <Props props={rootProps} />
      <h2>Tray.Trigger, Tray.Close</h2>
      <Props props={triggerProps} />
      <h2>Tray.Content</h2>
      <Props props={contentProps} />
      <h2>Tray.Body</h2>
      <Props props={bodyProps} />
      <h2>Tray.View</h2>
      <Props props={viewProps} />
      <h2>Tray.Title</h2>
      <Props props={titleProps} />
      <h2>Tray.Morph</h2>
      <Props props={morphProps} />
      <p>
        <code>Tray.Header</code>, <code>Tray.Footer</code> and <code>Tray.Description</code> take
        the props of the <code>View</code> or <code>Text</code> they render.
      </p>
    </DocsPage>
  );
}

function UseTrayPage() {
  return (
    <DocsPage
      href="/docs/use-tray"
      title="useTray"
      lead="Read and change the tray from anything inside Tray.Root."
    >
      <h2>Usage</h2>
      <Code
        code={`
const { view, setView, goBack, canGoBack, close } = useTray();`}
      />
      <h2>What it returns</h2>
      <Props props={useTrayFields} />
    </DocsPage>
  );
}

export { PropsPage, UseTrayPage };
