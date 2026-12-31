import type { IProp } from '../../components/table.tsx';

const transition = "'morph' | 'slide' | 'shift' | 'fade' | 'scale'";

const rootProps: Array<IProp> = [
  { name: 'open', type: 'boolean', note: 'Controls the tray. Pair it with onOpenChange.' },
  {
    name: 'defaultOpen',
    type: 'boolean',
    fallback: 'false',
    note: 'Whether an uncontrolled tray starts open.',
  },
  {
    name: 'onOpenChange',
    type: '(open: boolean) => void',
    note: 'Called when the tray opens or closes.',
  },
  { name: 'view', type: 'string', note: 'Controls the active view. Pair it with onViewChange.' },
  {
    name: 'defaultView',
    type: 'string',
    note: 'The view to start on. Without it, the first Tray.View.',
  },
  {
    name: 'onViewChange',
    type: '(view: string) => void',
    note: 'Called when the active view changes.',
  },
  {
    name: 'resetOnClose',
    type: 'boolean',
    fallback: 'true',
    note: 'Go back to the starting view after closing.',
  },
  {
    name: 'transition',
    type: transition,
    fallback: "'morph'",
    note: 'How content changes, unless a part sets its own.',
  },
  {
    name: 'duration',
    type: 'number',
    fallback: '0.25',
    note: 'How long content takes to change, in seconds.',
  },
  { name: 'animation', type: 'preset | object', fallback: "'default'", note: 'The springs.' },
];

const triggerProps: Array<IProp> = [
  {
    name: 'morph',
    type: 'boolean',
    fallback: 'false',
    note: 'Grow the tray out of this button. Not on Tray.Close.',
  },
  {
    name: 'asChild',
    type: 'boolean',
    fallback: 'false',
    note: 'Use the child as the button instead of rendering a Pressable.',
  },
];

const contentProps: Array<IProp> = [
  { name: 'backgroundColor', type: 'ColorValue', note: 'The card’s color.' },
  { name: 'cornerRadius', type: 'number', fallback: '32', note: 'The card’s corners.' },
  {
    name: 'cornerSmoothing',
    type: 'number',
    fallback: '0.6',
    note: 'How continuous the corners are.',
  },
  {
    name: 'horizontalInset',
    type: 'number',
    fallback: '16',
    note: 'Space at the sides of the card.',
  },
  { name: 'bottomOffset', type: 'number', fallback: '16', note: 'Space below the card.' },
  {
    name: 'topInset',
    type: 'number',
    fallback: '12',
    note: 'Space kept clear above a tall card, below the safe area.',
  },
  {
    name: 'maxWidth',
    type: 'number',
    fallback: '480',
    note: 'The widest the card gets, for tablets.',
  },
  { name: 'backdropColor', type: 'ColorValue', note: 'The color behind the card.' },
  { name: 'backdropOpacity', type: 'number', fallback: '0.3', note: 'How strong that color is.' },
  {
    name: 'dismissible',
    type: 'boolean',
    fallback: 'true',
    note: 'Close on a drag down, a tap outside, or Android’s back button.',
  },
  { name: 'draggable', type: 'boolean', fallback: 'true', note: 'Let the card follow a finger.' },
  {
    name: 'fadeOnDrag',
    type: 'boolean',
    fallback: 'true',
    note: 'Fade the card as it’s dragged away.',
  },
  { name: 'fullScreen', type: 'boolean', note: 'Cover the whole screen. Overrides setFullScreen.' },
  { name: 'stack', type: 'boolean', fallback: 'false', note: 'Push the tray below up and back.' },
  { name: 'onDidPresent', type: '() => void', note: 'Called once the tray has finished opening.' },
  { name: 'onDidDismiss', type: '() => void', note: 'Called once the tray has finished closing.' },
];

const bodyProps: Array<IProp> = [
  { name: 'transition', type: transition, note: 'Overrides the one on Tray.Root.' },
  { name: 'duration', type: 'number', note: 'Overrides the one on Tray.Root, in seconds.' },
  { name: 'spring', type: 'object', note: 'A spring for this part alone.' },
];

const viewProps: Array<IProp> = [
  { name: 'name', type: 'string', note: 'Required. What you pass to setView.' },
  {
    name: 'fullScreen',
    type: 'boolean',
    fallback: 'false',
    note: 'Cover the whole screen while this view is active.',
  },
];

const morphProps: Array<IProp> = [
  {
    name: 'value',
    type: 'string | number | boolean',
    note: 'Required. The children animate when it changes.',
  },
  ...bodyProps,
];

const titleProps: Array<IProp> = [
  {
    name: 'transition',
    type: transition,
    note: 'Animate the title when its text changes. Off without it.',
  },
  {
    name: 'align',
    type: "'start' | 'center' | 'end'",
    fallback: "'start'",
    note: 'Where the title sits. Needs a transition.',
  },
  {
    name: 'value',
    type: 'string | number | boolean',
    note: 'What to watch for changes, if not the text.',
  },
];

const useTrayFields: Array<IProp> = [
  { name: 'open', type: 'boolean', note: 'Whether the tray is open.' },
  { name: 'setOpen', type: '(open: boolean) => void', note: 'Opens or closes it.' },
  { name: 'close', type: '() => void', note: 'Closes it.' },
  { name: 'view', type: 'string | undefined', note: 'The active view.' },
  { name: 'setView', type: '(view: string) => void', note: 'Moves to another view.' },
  { name: 'goBack', type: '() => void', note: 'Returns to the previous view.' },
  { name: 'canGoBack', type: 'boolean', note: 'Whether there is a previous view.' },
  {
    name: 'direction',
    type: "'forward' | 'backward'",
    note: 'Which way the last view change went.',
  },
  { name: 'fullScreen', type: 'boolean', note: 'Whether the card covers the screen.' },
  {
    name: 'setFullScreen',
    type: '(fullScreen: boolean) => void',
    note: 'Expands the card, or brings it back.',
  },
];

export {
  bodyProps,
  contentProps,
  morphProps,
  rootProps,
  titleProps,
  triggerProps,
  useTrayFields,
  viewProps,
};
