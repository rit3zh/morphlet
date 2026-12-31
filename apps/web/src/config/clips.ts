import overviewPoster from '../media/overview.avif?inline';
import overviewAv1 from '../media/overview.av1.mp4';
import overviewH264 from '../media/overview.h264.mp4';
import trayDarkPoster from '../media/tray.dark.avif?inline';
import trayDarkAv1 from '../media/tray.dark.av1.mp4';
import trayDarkH264 from '../media/tray.dark.h264.mp4';
import trayLightPoster from '../media/tray.light.avif?inline';
import trayLightAv1 from '../media/tray.light.av1.mp4';
import trayLightH264 from '../media/tray.light.h264.mp4';
import triggerDarkPoster from '../media/trigger.dark.avif?inline';
import triggerDarkAv1 from '../media/trigger.dark.av1.mp4';
import triggerDarkH264 from '../media/trigger.dark.h264.mp4';
import triggerLightPoster from '../media/trigger.light.avif?inline';
import triggerLightAv1 from '../media/trigger.light.av1.mp4';
import triggerLightH264 from '../media/trigger.light.h264.mp4';
import viewsDarkPoster from '../media/views.dark.avif?inline';
import viewsDarkAv1 from '../media/views.dark.av1.mp4';
import viewsDarkH264 from '../media/views.dark.h264.mp4';
import viewsLightPoster from '../media/views.light.avif?inline';
import viewsLightAv1 from '../media/views.light.av1.mp4';
import viewsLightH264 from '../media/views.light.h264.mp4';
import titleDarkPoster from '../media/title.dark.avif?inline';
import titleDarkAv1 from '../media/title.dark.av1.mp4';
import titleDarkH264 from '../media/title.dark.h264.mp4';
import titleLightPoster from '../media/title.light.avif?inline';
import titleLightAv1 from '../media/title.light.av1.mp4';
import titleLightH264 from '../media/title.light.h264.mp4';
import stackDarkPoster from '../media/stack.dark.avif?inline';
import stackDarkAv1 from '../media/stack.dark.av1.mp4';
import stackDarkH264 from '../media/stack.dark.h264.mp4';
import stackLightPoster from '../media/stack.light.avif?inline';
import stackLightAv1 from '../media/stack.light.av1.mp4';
import stackLightH264 from '../media/stack.light.h264.mp4';
import fullScreenDarkPoster from '../media/full-screen.dark.avif?inline';
import fullScreenDarkAv1 from '../media/full-screen.dark.av1.mp4';
import fullScreenDarkH264 from '../media/full-screen.dark.h264.mp4';
import fullScreenLightPoster from '../media/full-screen.light.avif?inline';
import fullScreenLightAv1 from '../media/full-screen.light.av1.mp4';
import fullScreenLightH264 from '../media/full-screen.light.h264.mp4';
import keyboardDarkPoster from '../media/keyboard.dark.avif?inline';
import keyboardDarkAv1 from '../media/keyboard.dark.av1.mp4';
import keyboardDarkH264 from '../media/keyboard.dark.h264.mp4';
import keyboardLightPoster from '../media/keyboard.light.avif?inline';
import keyboardLightAv1 from '../media/keyboard.light.av1.mp4';
import keyboardLightH264 from '../media/keyboard.light.h264.mp4';
import transitionsDarkPoster from '../media/transitions.dark.avif?inline';
import transitionsDarkAv1 from '../media/transitions.dark.av1.mp4';
import transitionsDarkH264 from '../media/transitions.dark.h264.mp4';
import transitionsLightPoster from '../media/transitions.light.avif?inline';
import transitionsLightAv1 from '../media/transitions.light.av1.mp4';
import transitionsLightH264 from '../media/transitions.light.h264.mp4';
import draggingDarkPoster from '../media/dragging.dark.avif?inline';
import draggingDarkAv1 from '../media/dragging.dark.av1.mp4';
import draggingDarkH264 from '../media/dragging.dark.h264.mp4';
import draggingLightPoster from '../media/dragging.light.avif?inline';
import draggingLightAv1 from '../media/dragging.light.av1.mp4';
import draggingLightH264 from '../media/dragging.light.h264.mp4';
import presetsPoster from '../media/presets.avif?inline';
import presetsAv1 from '../media/presets.av1.mp4';
import presetsH264 from '../media/presets.h264.mp4';

interface IRecording {
  /** The first frame, inlined so it paints with the page. */
  poster: string;
  av1: string;
  h264: string;
}

interface IClip {
  light: IRecording;
  dark: IRecording;
  /** What happens in the recording, for people who can't see it. */
  alt: string;
}

/** Encoded by `scripts/media.mjs`, once on each theme's tile color. */
const clips = {
  tray: {
    light: { poster: trayLightPoster, av1: trayLightAv1, h264: trayLightH264 },
    dark: { poster: trayDarkPoster, av1: trayDarkAv1, h264: trayDarkH264 },
    alt: 'A tray titled Hello springs up from the bottom of the screen, then drops away.',
  },
  trigger: {
    light: { poster: triggerLightPoster, av1: triggerLightAv1, h264: triggerLightH264 },
    dark: { poster: triggerDarkPoster, av1: triggerDarkAv1, h264: triggerDarkH264 },
    alt: 'A Continue button in the middle of the screen grows into a tray at the bottom, then the tray shrinks back into the button.',
  },
  views: {
    light: { poster: viewsLightPoster, av1: viewsLightAv1, h264: viewsLightH264 },
    dark: { poster: viewsDarkPoster, av1: viewsDarkAv1, h264: viewsDarkH264 },
    alt: 'A small tray grows taller to fit its next view, then shrinks when going back.',
  },
  title: {
    light: { poster: titleLightPoster, av1: titleLightAv1, h264: titleLightH264 },
    dark: { poster: titleDarkPoster, av1: titleDarkAv1, h264: titleDarkH264 },
    alt: 'The title Add to Folder drifts from the left to the center while it fades into New Folder.',
  },
  stack: {
    light: { poster: stackLightPoster, av1: stackLightAv1, h264: stackLightH264 },
    dark: { poster: stackDarkPoster, av1: stackDarkAv1, h264: stackDarkH264 },
    alt: 'Three trays open one after another. Each pushes the ones below it up and back.',
  },
  fullScreen: {
    light: { poster: fullScreenLightPoster, av1: fullScreenLightAv1, h264: fullScreenLightH264 },
    dark: { poster: fullScreenDarkPoster, av1: fullScreenDarkAv1, h264: fullScreenDarkH264 },
    alt: 'A tray titled Photo expands until it covers the whole screen, then returns to a card.',
  },
  keyboard: {
    light: { poster: keyboardLightPoster, av1: keyboardLightAv1, h264: keyboardLightH264 },
    dark: { poster: keyboardDarkPoster, av1: keyboardDarkAv1, h264: keyboardDarkH264 },
    alt: 'Tapping the text field in a tray brings up the keyboard, and the tray rises to sit above it.',
  },
  transitions: {
    light: { poster: transitionsLightPoster, av1: transitionsLightAv1, h264: transitionsLightH264 },
    dark: { poster: transitionsDarkPoster, av1: transitionsDarkAv1, h264: transitionsDarkH264 },
    alt: 'A label in a tray changes from morph to slide, shift, fade and scale, each using the transition it names.',
  },
  dragging: {
    light: { poster: draggingLightPoster, av1: draggingLightAv1, h264: draggingLightH264 },
    dark: { poster: draggingDarkPoster, av1: draggingDarkAv1, h264: draggingDarkH264 },
    alt: 'One tray is dragged down and closes. A second one, locked, stretches and springs back.',
  },
} satisfies Record<string, IClip>;

/** Four bare screens. `PresetPhones` draws the phones, so one recording suits both themes. */
const presetsClip: IRecording = { poster: presetsPoster, av1: presetsAv1, h264: presetsH264 };

/** The Overview page's recording, as it was made. It's the same in both themes. */
const overviewClip: IRecording = { poster: overviewPoster, av1: overviewAv1, h264: overviewH264 };

type TClipName = keyof typeof clips;

export { clips, overviewClip, presetsClip };
export type { IRecording, TClipName };
