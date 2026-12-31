import { useState, type ComponentType, type ReactNode } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import {
  Tray,
  useTray,
  type TrayAnimationPreset,
  type TrayRootProps,
  type TrayTransition,
} from 'morphlet';

import {
  CircleButton,
  PillButton,
  PlaygroundTrayHeader,
  TrayRow,
  playgroundTrayStyles as s,
} from '../tray-playground/playground-tray-parts';
import {
  TRAY_CONTENT,
  playgroundColors,
  playgroundType,
} from '../tray-playground/playground.theme';

interface IPreviewProps {
  preset?: TrayAnimationPreset;
}

const TRANSITIONS: TrayTransition[] = [
  'morph',
  'slide',
  'shift',
  'fade',
  'scale',
];

function Stage({ children }: { children: ReactNode }) {
  return <View style={styles.stage}>{children}</View>;
}

function OpenButton({
  label = 'Open tray',
  morph,
}: {
  label?: string;
  morph?: boolean;
}) {
  return (
    <View style={styles.button}>
      <Tray.Trigger asChild morph={morph}>
        <PillButton label={label} variant="filled" />
      </Tray.Trigger>
    </View>
  );
}

function Message({ children }: { children: string }) {
  return <Tray.Description style={s.description}>{children}</Tray.Description>;
}

function DoneFooter() {
  return (
    <Tray.Footer style={s.actions}>
      <Tray.Close asChild>
        <PillButton label="Done" variant="filled" />
      </Tray.Close>
    </Tray.Footer>
  );
}

function HeroPreview() {
  return (
    <Tray.Root defaultView="create">
      <View style={styles.corner}>
        <Tray.Trigger asChild morph>
          <PillButton label="New" icon="plus" variant="filled" />
        </Tray.Trigger>
      </View>
      <Tray.Content {...TRAY_CONTENT}>
        <PlaygroundTrayHeader
          views={{
            create: { title: 'Create' },
            folder: { title: 'New Folder' },
          }}
        />
        <Tray.Body>
          <Tray.View name="create">
            <CreateRows />
          </Tray.View>
          <Tray.View name="folder">
            <View style={s.page}>
              <Message>Keep related notes together in one place.</Message>
              <View style={styles.block} />
              <Tray.Close asChild>
                <PillButton label="Create Folder" variant="filled" />
              </Tray.Close>
            </View>
          </Tray.View>
        </Tray.Body>
      </Tray.Content>
    </Tray.Root>
  );
}

function CreateRows() {
  const { setView } = useTray();

  return (
    <View style={styles.rows}>
      <TrayRow icon="square.and.pencil" label="Note" navigates />
      <TrayRow
        icon="folder"
        label="Folder"
        navigates
        onPress={() => setView('folder')}
      />
      <TrayRow icon="tag" label="Tag" navigates />
    </View>
  );
}

function SimpleTray({ children, ...root }: TrayRootProps) {
  return (
    <Tray.Root {...root}>
      <Stage>{children}</Stage>
      <Tray.Content {...TRAY_CONTENT}>
        <PlaygroundTrayHeader title="Hello" />
        <Tray.Body>
          <View style={s.page}>
            <Message>A tray that springs to fit its content.</Message>
          </View>
        </Tray.Body>
        <DoneFooter />
      </Tray.Content>
    </Tray.Root>
  );
}

function TrayPreview() {
  return (
    <SimpleTray>
      <OpenButton />
    </SimpleTray>
  );
}

function TriggerPreview() {
  return (
    <SimpleTray>
      <OpenButton label="Continue" morph />
    </SimpleTray>
  );
}

function PresetPreview({ preset = 'default' }: IPreviewProps) {
  return (
    <SimpleTray animation={preset}>
      <Text style={styles.caption}>{preset}</Text>
      <OpenButton />
    </SimpleTray>
  );
}

function ViewsPreview() {
  return (
    <Tray.Root defaultView="small">
      <Stage>
        <OpenButton />
      </Stage>
      <Tray.Content {...TRAY_CONTENT}>
        <PlaygroundTrayHeader
          views={{ small: { title: 'Small' }, large: { title: 'Large' } }}
        />
        <Tray.Body>
          <Tray.View name="small">
            <ViewPage height={80} />
          </Tray.View>
          <Tray.View name="large">
            <ViewPage height={320} />
          </Tray.View>
        </Tray.Body>
      </Tray.Content>
    </Tray.Root>
  );
}

function ViewPage({ height }: { height: number }) {
  const { view, setView, goBack } = useTray();
  const isLarge = view === 'large';

  return (
    <View style={s.page}>
      <View style={[styles.block, { height }]} />
      <PillButton
        label={isLarge ? 'Go back' : 'Next view'}
        variant="filled"
        onPress={() => (isLarge ? goBack() : setView('large'))}
      />
    </View>
  );
}

function TitlePreview() {
  return (
    <Tray.Root defaultView="add">
      <Stage>
        <OpenButton />
      </Stage>
      <Tray.Content {...TRAY_CONTENT}>
        <PlaygroundTrayHeader
          views={{
            add: { title: 'Add to Folder' },
            new: { title: 'New Folder' },
          }}
        />
        <Tray.Body transition="fade">
          <Tray.View name="add">
            <TitleRow />
          </Tray.View>
          <Tray.View name="new">
            <View style={s.page}>
              <Message>The title follows its new position.</Message>
            </View>
          </Tray.View>
        </Tray.Body>
      </Tray.Content>
    </Tray.Root>
  );
}

function TitleRow() {
  const { setView } = useTray();

  return (
    <View style={styles.rows}>
      <TrayRow
        icon="folder.badge.plus"
        label="New folder"
        navigates
        onPress={() => setView('new')}
      />
    </View>
  );
}

function StackPreview() {
  return (
    <Tray.Root>
      <Stage>
        <OpenButton />
      </Stage>
      <Tray.Content {...TRAY_CONTENT}>
        <StackLevel level={1} />
      </Tray.Content>
    </Tray.Root>
  );
}

function StackLevel({ level }: { level: number }) {
  return (
    <>
      <PlaygroundTrayHeader title={`Tray ${level}`} />
      <Tray.Body>
        <View style={s.page}>
          <View style={[styles.block, { height: 220 - level * 50 }]} />
        </View>
      </Tray.Body>
      {level < 3 ? (
        <Tray.Footer style={s.actions}>
          <Tray.Root>
            <Tray.Trigger asChild morph>
              <PillButton label="Open another" variant="filled" />
            </Tray.Trigger>
            <Tray.Content stack {...TRAY_CONTENT}>
              <StackLevel level={level + 1} />
            </Tray.Content>
          </Tray.Root>
        </Tray.Footer>
      ) : (
        <DoneFooter />
      )}
    </>
  );
}

function FullScreenPreview() {
  return (
    <Tray.Root>
      <Stage>
        <OpenButton />
      </Stage>
      <Tray.Content {...TRAY_CONTENT}>
        <PlaygroundTrayHeader title="Photo" accessory={<ExpandButton />} />
        <Tray.Body>
          <View style={[s.page, styles.fill]}>
            <View style={[styles.block, styles.fill, styles.tall]} />
          </View>
        </Tray.Body>
      </Tray.Content>
    </Tray.Root>
  );
}

function ExpandButton() {
  const { fullScreen, setFullScreen } = useTray();

  return (
    <CircleButton
      icon={
        fullScreen
          ? 'arrow.down.right.and.arrow.up.left'
          : 'arrow.up.left.and.arrow.down.right'
      }
      label={fullScreen ? 'Collapse' : 'Expand'}
      onPress={() => setFullScreen(!fullScreen)}
    />
  );
}

function KeyboardPreview() {
  return (
    <Tray.Root>
      <Stage>
        <OpenButton />
      </Stage>
      <Tray.Content {...TRAY_CONTENT}>
        <PlaygroundTrayHeader title="Message" />
        <Tray.Body>
          <View style={s.page}>
            <TextInput
              placeholder="Say something"
              placeholderTextColor={playgroundColors.label}
              selectionColor={playgroundColors.accent}
              autoCorrect={false}
              style={styles.input}
            />
            <Tray.Close asChild>
              <PillButton label="Send" variant="filled" />
            </Tray.Close>
          </View>
        </Tray.Body>
      </Tray.Content>
    </Tray.Root>
  );
}

function TransitionsPreview() {
  const [index, setIndex] = useState(0);
  const transition = TRANSITIONS[index % TRANSITIONS.length]!;

  return (
    <Tray.Root>
      <Stage>
        <OpenButton />
      </Stage>
      <Tray.Content {...TRAY_CONTENT}>
        <PlaygroundTrayHeader title="Transitions" />
        <Tray.Body>
          <View style={s.page}>
            <View style={styles.window}>
              <Tray.Morph value={index} transition={transition}>
                <View style={[styles.block, styles.centered]}>
                  <Text style={styles.name}>{transition}</Text>
                </View>
              </Tray.Morph>
            </View>
            <PillButton
              label="Next"
              variant="filled"
              onPress={() => setIndex(index + 1)}
            />
          </View>
        </Tray.Body>
      </Tray.Content>
    </Tray.Root>
  );
}

function MorphPreview() {
  const [count, setCount] = useState(1);

  return (
    <Stage>
      <Tray.Morph value={count} transition="scale">
        <Text style={styles.count}>{count}</Text>
      </Tray.Morph>
      <View style={styles.button}>
        <PillButton
          label="Add one"
          variant="filled"
          onPress={() => setCount(count === 4 ? 1 : count + 1)}
        />
      </View>
    </Stage>
  );
}

function DraggingPreview() {
  return (
    <Stage>
      <DragTray label="Dismissible" dismissible />
      <DragTray label="Locked" dismissible={false} />
    </Stage>
  );
}

function DragTray({
  label,
  dismissible,
}: {
  label: string;
  dismissible: boolean;
}) {
  return (
    <Tray.Root>
      <OpenButton label={label} />
      <Tray.Content {...TRAY_CONTENT} dismissible={dismissible}>
        <PlaygroundTrayHeader title={label} />
        <Tray.Body>
          <View style={s.page}>
            <Message>
              {dismissible ? 'Drag down to close.' : 'Drag down, it holds on.'}
            </Message>
            <View style={styles.block} />
          </View>
        </Tray.Body>
        <DoneFooter />
      </Tray.Content>
    </Tray.Root>
  );
}

export const PREVIEWS: Record<string, ComponentType<IPreviewProps>> = {
  'hero': HeroPreview,
  'tray': TrayPreview,
  'trigger': TriggerPreview,
  'views': ViewsPreview,
  'title': TitlePreview,
  'stack': StackPreview,
  'full-screen': FullScreenPreview,
  'keyboard': KeyboardPreview,
  'presets': PresetPreview,
  'transitions': TransitionsPreview,
  'morph': MorphPreview,
  'dragging': DraggingPreview,
};

const styles = StyleSheet.create({
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  button: {
    width: 200,
  },
  corner: {
    position: 'absolute',
    right: 24,
    bottom: 48,
    width: 124,
  },
  rows: {
    paddingBottom: 14,
  },
  block: {
    height: 120,
    borderRadius: 20,
    borderCurve: 'continuous',
    backgroundColor: playgroundColors.card,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  window: {
    overflow: 'hidden',
    borderRadius: 20,
    borderCurve: 'continuous',
  },
  fill: {
    flexGrow: 1,
  },
  tall: {
    minHeight: 260,
  },
  caption: {
    ...playgroundType.value,
    textTransform: 'capitalize',
    color: playgroundColors.label,
  },
  name: {
    ...playgroundType.heading,
    color: playgroundColors.text,
  },
  count: {
    ...playgroundType.display,
    fontSize: 88,
    color: playgroundColors.text,
  },
  input: {
    ...playgroundType.label,
    height: 54,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderCurve: 'continuous',
    color: playgroundColors.text,
    backgroundColor: playgroundColors.card,
  },
});
