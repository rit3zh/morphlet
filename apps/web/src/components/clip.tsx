import { clips } from '../config/clips.ts';
import type { IRecording, TClipName } from '../config/clips.ts';
import { Icon } from './icon.tsx';

interface IRecordingProps {
  recording: IRecording;
  alt: string;
  width: number;
  height: number;
}

/**
 * A recording over its own first frame. The frame paints with the page and the video starts from
 * the same picture, so there is no gap and no flash.
 */
function Recording({ recording, alt, width, height }: IRecordingProps) {
  return (
    <>
      <img src={recording.poster} alt="" width={width} height={height} />
      <video
        muted
        loop
        playsinline
        disableremoteplayback
        preload="none"
        width={width}
        height={height}
        aria-label={alt}
      >
        <source src={recording.av1} type='video/mp4; codecs="av01.0.08M.10"' />
        <source src={recording.h264} type='video/mp4; codecs="avc1.640028"' />
      </video>
    </>
  );
}

/** Pauses and plays the recording it sits on. The browser script wires it up. */
function PlaybackButton() {
  return (
    <button type="button" class="playback" data-playback aria-label="Pause">
      <Icon name="playback" />
    </button>
  );
}

/** A phone on a tile. There is a recording for each theme, and only the visible one is loaded. */
function Clip({ name }: { name: TClipName }) {
  const { alt, light, dark } = clips[name];
  return (
    <figure class="clip">
      <div class="on-light" data-clip>
        <Recording recording={light} alt={alt} width={1512} height={1080} />
        <PlaybackButton />
      </div>
      <div class="on-dark" data-clip>
        <Recording recording={dark} alt={alt} width={1512} height={1080} />
        <PlaybackButton />
      </div>
    </figure>
  );
}

export { Clip, PlaybackButton, Recording };
