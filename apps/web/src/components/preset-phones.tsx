import { presetsClip } from '../config/clips.ts';
import { PlaybackButton, Recording } from './clip.tsx';

// Where `scripts/media.mjs` puts each screen: 402 by 874, with this much room on every side.
const SCREEN = { width: 402, height: 874, radius: 62 };
const ROOM = 36;
const CELL = SCREEN.width + ROOM * 2;
const WIDTH = CELL * 4;
const HEIGHT = SCREEN.height + ROOM * 2;

/** A rounded rectangle around each screen, `grow` larger on every side, as one path. */
function outlines(grow: number): string {
  const r = SCREEN.radius + grow;
  const w = SCREEN.width + grow * 2 - r * 2;
  const h = SCREEN.height + grow * 2 - r * 2;
  return [0, 1, 2, 3]
    .map(
      (index) =>
        `M${index * CELL + ROOM - grow + r} ${ROOM - grow}h${w}a${r} ${r} 0 0 1 ${r} ${r}v${h}a${r} ${r} 0 0 1-${r} ${r}h-${w}a${r} ${r} 0 0 1-${r}-${r}v-${h}a${r} ${r} 0 0 1 ${r}-${r}z`,
    )
    .join('');
}

/** The presets recording has bare, square screens. This draws a phone around each of the four. */
function PresetPhones() {
  const screens = outlines(-0.5);
  return (
    <figure class="clip phones" data-clip>
      <div>
        <Recording
          recording={presetsClip}
          alt="Four phones open and close the same tray at once, one for each preset: default, smooth, snappy and bouncy."
          width={WIDTH}
          height={HEIGHT}
        />
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
          <path
            class="around"
            fill-rule="evenodd"
            d={`M-9-9h${WIDTH + 18}v${HEIGHT + 18}H-9z${screens}`}
          />
          <path fill="#54303a" fill-rule="evenodd" d={outlines(12.5) + screens} />
          <path fill="#2a151b" fill-rule="evenodd" d={outlines(11) + screens} />
          <path fill="#000" fill-rule="evenodd" d={outlines(7) + screens} />
        </svg>
      </div>
      <PlaybackButton />
    </figure>
  );
}

export { PresetPhones };
