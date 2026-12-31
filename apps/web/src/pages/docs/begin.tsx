import { Clip, PlaybackButton, Recording } from '../../components/clip.tsx';
import { Code } from '../../components/code.tsx';
import { DocsPage } from '../../components/docs-page.tsx';
import { Table } from '../../components/table.tsx';
import { overviewClip } from '../../config/clips.ts';

function OverviewPage() {
  return (
    <DocsPage
      href="/docs"
      title="Overview"
      lead="A floating tray for React Native that grows out of its button."
    >
      <figure class="clip overview" data-clip>
        <Recording
          recording={overviewClip}
          alt="An Android phone opens a tray called iCloud Backup. It grows and shrinks to fit a private key, a recovery phrase and a warning, fills the screen, then closes again."
          width={1600}
          height={1026}
        />
        <PlaybackButton />
      </figure>
      <h2>Components</h2>
      <Table
        columns={['Component', 'What it is']}
        rows={[
          {
            term: 'Tray.Root',
            href: '/docs/getting-started',
            cells: ['Holds whether the tray is open, and its active view'],
          },
          {
            term: 'Tray.Trigger',
            href: '/docs/trigger',
            cells: ['Opens the tray, and can turn into it'],
          },
          {
            term: 'Tray.Content',
            href: '/docs/getting-started',
            cells: ['The card, as tall as what’s inside'],
          },
          {
            term: 'Tray.View',
            href: '/docs/views',
            cells: ['One step of a tray that has several'],
          },
          {
            term: 'Tray.Title',
            href: '/docs/title',
            cells: ['A title that can animate when it changes'],
          },
          {
            term: 'Tray.Morph',
            href: '/docs/morph',
            cells: ['Animates anything when a value changes'],
          },
        ]}
      />
      <h2>Native underneath</h2>
      <p>
        The card, its springs and its gestures are native on iOS and Android. What goes inside is up
        to you: the parts come without styles.
      </p>
    </DocsPage>
  );
}

function GettingStartedPage() {
  return (
    <DocsPage
      href="/docs/getting-started"
      title="Getting Started"
      lead="Install Morphlet and open a first tray."
    >
      <h2>Install</h2>
      <p>With Expo:</p>
      <Code lang="sh" code={`npx expo install morphlet\nnpx expo run:ios`} />
      <p>With the React Native CLI:</p>
      <Code lang="sh" code={`npm install morphlet\ncd ios && pod install`} />
      <p>
        Morphlet needs the New Architecture, and API 24 or later on Android. It has native code, so
        on Expo it runs in a development build and not in Expo Go.
      </p>

      <h2>First tray</h2>
      <Clip name="tray" />
      <Code
        code={`
import { Text } from 'react-native';
import { Tray } from 'morphlet';

export function Example() {
  return (
    <Tray.Root>
      <Tray.Trigger>
        <Text>Open tray</Text>
      </Tray.Trigger>

      <Tray.Content>
        <Tray.Header>
          <Tray.Title>Hello</Tray.Title>
        </Tray.Header>
        <Tray.Body>
          <Tray.Description>
            A tray that springs to fit its content.
          </Tray.Description>
        </Tray.Body>
        <Tray.Footer>
          <Tray.Close>
            <Text>Done</Text>
          </Tray.Close>
        </Tray.Footer>
      </Tray.Content>
    </Tray.Root>
  );
}`}
      />
      <p>
        The header and footer stay put while the body between them changes. To control the tray
        yourself, pass <code>open</code> and <code>onOpenChange</code> to <code>Tray.Root</code>.
      </p>
    </DocsPage>
  );
}

export { GettingStartedPage, OverviewPage };
