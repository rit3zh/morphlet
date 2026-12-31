import { Clip } from '../../components/clip.tsx';
import { Code } from '../../components/code.tsx';
import { DocsPage } from '../../components/docs-page.tsx';
import { Props, Table } from '../../components/table.tsx';
import { morphProps, titleProps, triggerProps, viewProps } from './props.ts';

function TriggerPage() {
  return (
    <DocsPage
      href="/docs/trigger"
      title="Trigger"
      lead="Opens the tray. With morph, the button turns into it."
    >
      <Clip name="trigger" />
      <h2>Usage</h2>
      <Code
        code={`
<Tray.Trigger asChild morph>
  <Button label="Continue" />
</Tray.Trigger>`}
      />
      <p>
        <code>asChild</code> keeps your own button instead of the <code>Pressable</code> that
        Morphlet renders. Your component has to pass <code>onPress</code> and <code>ref</code> on to
        a native view: the ref is how the tray finds where to grow from.
      </p>
      <p>
        <code>Tray.Close</code> works the same way and closes the tray.
      </p>
      <h2>Props</h2>
      <Props props={triggerProps} />
    </DocsPage>
  );
}

function ViewsPage() {
  return (
    <DocsPage
      href="/docs/views"
      title="Views"
      lead="Several steps in one tray. The card springs to the size of each."
    >
      <Clip name="views" />
      <h2>Usage</h2>
      <Code
        code={`
<Tray.Root defaultView="small">
  <Tray.Trigger>…</Tray.Trigger>
  <Tray.Content>
    <Tray.Body>
      <Tray.View name="small">
        <Small />
      </Tray.View>
      <Tray.View name="large">
        <Large />
      </Tray.View>
    </Tray.Body>
  </Tray.Content>
</Tray.Root>`}
      />
      <p>
        Only the active view is rendered. Move between views with{' '}
        <a href="/docs/use-tray">useTray</a>, from anything inside <code>Tray.Root</code>. It keeps
        a history, so <code>goBack</code> works.
      </p>
      <Code
        code={`
function Small() {
  const { setView } = useTray();

  return (
    <Button label="Next view" onPress={() => setView('large')} />
  );
}`}
      />
      <p>
        After it closes, the tray starts from its first view again. Set <code>resetOnClose</code> to{' '}
        <code>false</code> on <code>Tray.Root</code> to keep its place.
      </p>
      <h2>Props</h2>
      <Props props={viewProps} />
    </DocsPage>
  );
}

function TitlePage() {
  return (
    <DocsPage
      href="/docs/title"
      title="Title"
      lead="A title that moves to its new place as its text changes."
    >
      <Clip name="title" />
      <h2>Usage</h2>
      <Code
        code={`
function Header() {
  const { view, canGoBack } = useTray();

  return (
    <Tray.Header>
      <Tray.Title
        transition="shift"
        align={canGoBack ? 'center' : 'start'}
      >
        {view === 'new' ? 'New Folder' : 'Add to Folder'}
      </Tray.Title>
    </Tray.Header>
  );
}`}
      />
      <p>
        With <code>shift</code>, the old and new titles drift together from one alignment to the
        other as they cross-fade.
      </p>
      <h2>Props</h2>
      <Props props={titleProps} />
    </DocsPage>
  );
}

function MorphPage() {
  return (
    <DocsPage
      href="/docs/morph"
      title="Morph"
      lead="Animates its children whenever a value changes."
    >
      <Clip name="transitions" />
      <h2>Usage</h2>
      <Code
        code={`
<Tray.Morph value={count} transition="scale">
  <Text>{count}</Text>
</Tray.Morph>`}
      />
      <p>It works outside a tray too.</p>
      <h2>Transitions</h2>
      <Table
        columns={['Transition', 'What it does']}
        rows={[
          { term: 'morph', cells: ['The default. Scales a little, with a small vertical drift'] },
          { term: 'slide', cells: ['Moves a full width, in the direction you’re going'] },
          { term: 'shift', cells: ['A short drift with a cross-fade'] },
          { term: 'fade', cells: ['A cross-fade in place'] },
          { term: 'scale', cells: ['Both sides scale while they cross-fade'] },
        ]}
      />
      <p>
        <code>Tray.Root</code>, <code>Tray.Body</code> and <code>Tray.Title</code> take the same
        names.
      </p>
      <h2>Props</h2>
      <Props props={morphProps} />
    </DocsPage>
  );
}

export { MorphPage, TitlePage, TriggerPage, ViewsPage };
