import { Clip } from '../../components/clip.tsx';
import { Code } from '../../components/code.tsx';
import { DocsPage } from '../../components/docs-page.tsx';
import { PresetPhones } from '../../components/preset-phones.tsx';
import { Table } from '../../components/table.tsx';

function StackingPage() {
  return (
    <DocsPage
      href="/docs/stacking"
      title="Stacking"
      lead="Open a tray from a tray. The one below moves up and back."
    >
      <Clip name="stack" />
      <h2>Usage</h2>
      <p>
        Put a <code>Tray.Root</code> inside another tray and add <code>stack</code> to its content.
        When the top one closes, the one below comes forward again.
      </p>
      <Code
        code={`
<Tray.Footer>
  <Tray.Root>
    <Tray.Trigger asChild morph>
      <Button label="Open another" />
    </Tray.Trigger>
    <Tray.Content stack>…</Tray.Content>
  </Tray.Root>
</Tray.Footer>`}
      />
    </DocsPage>
  );
}

function FullScreenPage() {
  return (
    <DocsPage
      href="/docs/full-screen"
      title="Full Screen"
      lead="Let the card take over the screen, then bring it back."
    >
      <Clip name="fullScreen" />
      <h2>From a button</h2>
      <Code
        code={`
function ExpandButton() {
  const { fullScreen, setFullScreen } = useTray();

  return (
    <Button
      label={fullScreen ? 'Collapse' : 'Expand'}
      onPress={() => setFullScreen(!fullScreen)}
    />
  );
}`}
      />
      <h2>For one view</h2>
      <p>
        If one step always needs the room, put <code>fullScreen</code> on its <code>Tray.View</code>{' '}
        instead.
      </p>
      <Code code={`<Tray.View name="photo" fullScreen>…</Tray.View>`} />
    </DocsPage>
  );
}

function KeyboardPage() {
  return (
    <DocsPage
      href="/docs/keyboard"
      title="Keyboard"
      lead="The tray rises with the keyboard. There is nothing to set up."
    >
      <Clip name="keyboard" />
      <h2>Usage</h2>
      <Code
        code={`
<Tray.Body>
  <TextInput placeholder="Say something" />
</Tray.Body>`}
      />
      <h2>Inside a ScrollView</h2>
      <p>
        If the tray is rendered inside a <code>ScrollView</code>, let taps through while the
        keyboard is up. Otherwise React Native spends the first tap on closing the keyboard, and
        buttons need a second one.
      </p>
      <Code code={`<ScrollView keyboardShouldPersistTaps="handled">…</ScrollView>`} />
    </DocsPage>
  );
}

function DraggingPage() {
  return (
    <DocsPage
      href="/docs/dragging"
      title="Dragging"
      lead="Pull a tray down to close it, or lock it in place."
    >
      <Clip name="dragging" />
      <h2>Usage</h2>
      <Code code={`<Tray.Content dismissible={false}>…</Tray.Content>`} />
      <h2>Options</h2>
      <Table
        columns={['On Tray.Content', 'What happens']}
        rows={[
          {
            term: 'dismissible={false}',
            cells: ['A drag stretches and springs back. Tapping outside does nothing'],
          },
          { term: 'draggable={false}', cells: ['The card doesn’t follow a finger at all'] },
          { term: 'fadeOnDrag={false}', cells: ['The card stays solid as it’s dragged away'] },
        ]}
      />
    </DocsPage>
  );
}

function SpringsPage() {
  return (
    <DocsPage href="/docs/springs" title="Springs" lead="Four presets, or your own numbers.">
      <PresetPhones />
      <h2>Presets</h2>
      <Code code={`<Tray.Root animation="snappy">…</Tray.Root>`} />
      <Table
        columns={['Preset', 'Response', 'Damping', 'Feel']}
        rows={[
          { term: 'default', cells: ['0.40', '0.75', 'A slight overshoot'] },
          { term: 'smooth', cells: ['0.50', '1.00', 'No overshoot'] },
          { term: 'snappy', cells: ['0.30', '0.85', 'Quick, barely bounces'] },
          { term: 'bouncy', cells: ['0.45', '0.62', 'Overshoots and settles'] },
        ]}
      />
      <p>These are the springs a tray opens with.</p>
      <h2>Your own</h2>
      <p>
        Start from a preset and replace single movements: <code>present</code>, <code>dismiss</code>
        , <code>morph</code>, <code>layout</code>, <code>content</code> or <code>drag</code>.
      </p>
      <Code
        code={`
<Tray.Root
  animation={{
    preset: 'smooth',
    morph: { response: 0.6, dampingFraction: 0.8 },
  }}
>
  …
</Tray.Root>`}
      />
      <p>
        A spring can also be a <code>stiffness</code> with <code>damping</code> and{' '}
        <code>mass</code>.
      </p>
    </DocsPage>
  );
}

export { DraggingPage, FullScreenPage, KeyboardPage, SpringsPage, StackingPage };
