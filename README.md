# Morphlet

https://github.com/user-attachments/assets/9c98763d-f6f1-4dfb-9a7b-90ca5087efc5

A native, morphing floating tray for React Native.

**[Read the docs →](https://morphlet.rit3zh.dev/docs)**

```tsx
<Tray.Root>
  <Tray.Trigger morph>…</Tray.Trigger>
  <Tray.Content>…</Tray.Content>
</Tray.Root>
```

## Installation

```sh
npm install morphlet
cd ios && pod install
```

Requires the New Architecture. Android API 24+. On Expo, use a development build. See [Getting Started](https://morphlet.rit3zh.dev/docs/getting-started).

## Usage

```tsx
import { Text } from 'react-native';
import { Tray } from 'morphlet';

export function Example() {
  return (
    <Tray.Root>
      <Tray.Trigger>
        <Text>Open</Text>
      </Tray.Trigger>

      <Tray.Content>
        <Tray.Header>
          <Tray.Title>Hello</Tray.Title>
        </Tray.Header>
        <Tray.Body>
          <Tray.Description>A tray that springs to fit.</Tray.Description>
        </Tray.Body>
        <Tray.Footer>
          <Tray.Close>
            <Text>Done</Text>
          </Tray.Close>
        </Tray.Footer>
      </Tray.Content>
    </Tray.Root>
  );
}
```

### Views

```tsx
<Tray.Root defaultView="options">
  <Tray.Trigger>…</Tray.Trigger>
  <Tray.Content>
    <Tray.Body>
      <Tray.View name="options">
        <Options />
      </Tray.View>
      <Tray.View name="details" fullScreen>
        <Details />
      </Tray.View>
    </Tray.Body>
  </Tray.Content>
</Tray.Root>;

function Options() {
  const { setView } = useTray();
  return <Row title="Details" onPress={() => setView('details')} />;
}
```

Wrap anything in `<Tray.Morph value={...}>` to transition it when `value` changes. Add `stack` to `Tray.Content` to push the tray below back like an iOS sheet.

More on [views](https://morphlet.rit3zh.dev/docs/views), [morphing content](https://morphlet.rit3zh.dev/docs/morph) and [stacking](https://morphlet.rit3zh.dev/docs/stacking).

Give `Tray.Title` a `transition` to animate it between views. With `shift`, the old and new titles drift together as they cross-fade, following the title from one alignment to the other:

```tsx
function Header() {
  const { view, canGoBack } = useTray();

  return (
    <Tray.Header>
      <Tray.Title transition="shift" align={canGoBack ? 'center' : 'start'}>
        {view === 'details' ? 'Details' : 'Options'}
      </Tray.Title>
    </Tray.Header>
  );
}
```

More on [titles](https://morphlet.rit3zh.dev/docs/title).

### Text inputs

If a tray with a `TextInput` is rendered inside a `ScrollView`, set `keyboardShouldPersistTaps="handled"` on that `ScrollView`. Otherwise React Native spends the first tap in the tray on closing the keyboard, and buttons need a second one. More on [the keyboard](https://morphlet.rit3zh.dev/docs/keyboard).

## API

The main parts are below. The docs list [every prop](https://morphlet.rit3zh.dev/docs/props) and everything [`useTray`](https://morphlet.rit3zh.dev/docs/use-tray) returns.

| Component                         | Purpose                                                                            |
| --------------------------------- | ---------------------------------------------------------------------------------- |
| `Tray.Root`                       | Open state and active view. `open`, `view`, `transition`, `animation`.             |
| `Tray.Trigger` / `Tray.Close`     | Open or close. `asChild`, and `morph` to grow the tray from the trigger.           |
| `Tray.Content`                    | The card. `backgroundColor`, `cornerRadius`, `dismissible`, `fullScreen`, `stack`. |
| `Tray.Header` / `Tray.Footer`     | Fixed sections around the body.                                                    |
| `Tray.Body` / `Tray.View`         | Morphs between named views.                                                        |
| `Tray.Morph`                      | Transitions children when `value` changes.                                         |
| `Tray.Title` / `Tray.Description` | Accessible text. `transition` and `align` animate the title when its text changes. |

```ts
const { open, close, view, setView, goBack, canGoBack, setFullScreen } =
  useTray();
```

**Transitions:** `morph` · `slide` · `shift` · `fade` · `scale`
**Animation presets:** `default` · `smooth` · `snappy` · `bouncy` — or pass custom springs:

```tsx
<Tray.Root animation={{ preset: 'smooth', morph: { response: 0.6, dampingFraction: 0.8 } }}>
```

More on [springs](https://morphlet.rit3zh.dev/docs/springs).

## Example

```sh
bun install
bun ios   # or: bun android
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT
