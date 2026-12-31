// Encodes the screen recordings for the docs. Needs ffmpeg with libsvtav1 and libx264.
//
//   node scripts/media.mjs            every clip
//   node scripts/media.mjs 04 07      only the clips whose names start like this
//   node scripts/media.mjs overview   only the one on the Overview page
//
// The recordings show a phone on white. Here the white around the phone is swapped for the color of
// the tile it sits on, once per theme, so the phone stands on the tile itself in light and dark.
// Keep `TILES` in step with `--tile` in `styles/site.css`.
import { execFile, spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const root = resolve(import.meta.dirname, '../../..');
const out = resolve(import.meta.dirname, '../src/media');
const only = process.argv.slice(2);

const JOBS = 3;
const TILES = { light: [245, 245, 247], dark: [22, 22, 24] };

/** The recordings are square. The tile is wider, so it carries on at both sides. */
const SIZE = 1080;
const WIDTH = 1512;
const SIDE = (WIDTH - SIZE) / 2;

/**
 * What counts as fully lit around the phone. On dark, anything a shadow can darken to does: a shadow
 * on near-black is only a few steps deep and shows up as bands.
 */
const WHITE = { light: 252, dark: 200 };
/** Darker than any shadow, so it must be the phone. */
const PHONE = 110;
/** Some recordings are a shade greyer at the sides. Blend that away over this many pixels. */
const BLEND = 100;

const color = ['-colorspace', '-color_primaries', '-color_trc'].flatMap((flag) => [flag, 'bt709']);
const quiet = { env: { ...process.env, SVT_LOG: '1' } };
const toYuv = 'scale=out_color_matrix=bt709:out_range=tv';
const mp4 = ['-movflags', '+faststart', '-color_range', 'tv', ...color];

/** The three files a clip becomes: AV1, H.264 for older browsers, and its first frame. */
const outputs = (name, filter, crf = 35) => [
  '-vf',
  filter,
  '-an',
  '-c:v',
  'libsvtav1',
  '-preset',
  '5',
  '-crf',
  String(crf),
  '-g',
  '240',
  '-pix_fmt',
  'yuv420p10le',
  ...mp4,
  join(out, `${name}.av1.mp4`),
  '-vf',
  filter,
  '-an',
  '-c:v',
  'libx264',
  '-preset',
  'slower',
  '-crf',
  '24',
  '-pix_fmt',
  'yuv420p',
  ...mp4,
  join(out, `${name}.h264.mp4`),
  '-vf',
  filter,
  '-frames:v',
  '1',
  '-c:v',
  'libsvtav1',
  '-crf',
  '30',
  '-pix_fmt',
  'yuv420p',
  ...color,
  join(out, `${name}.avif`),
];

/**
 * Puts one frame on a tile. In each row, everything up to the phone's dark edge is background.
 * Multiplying it by the tile's color keeps the phone's shadow and its smooth edge.
 */
function place(frame, canvas, tile, white) {
  for (let y = 0; y < SIZE; y++) {
    const row = y * SIZE * 3;
    const target = (y * WIDTH + SIDE) * 3;
    let left = 0;
    while (left < SIZE && frame[row + left * 3 + 1] > PHONE) {
      left++;
    }
    let right = SIZE;
    while (right > left && frame[row + right * 3 - 2] > PHONE) {
      right--;
    }

    for (let x = 0; x < SIZE; x++) {
      const from = row + x * 3;
      const to = target + x * 3;
      if (x >= left && x < right) {
        canvas[to] = frame[from];
        canvas[to + 1] = frame[from + 1];
        canvas[to + 2] = frame[from + 2];
        continue;
      }
      const shade = Math.min(1, frame[from + 1] / white);
      const blend = Math.min(1, x / BLEND, (SIZE - 1 - x) / BLEND);
      const light = 1 - (1 - shade) * blend;
      for (let c = 0; c < 3; c++) {
        canvas[to + c] = Math.round(tile[c] * light);
      }
    }
  }
}

/** Reads a recording frame by frame, as RGB. */
async function* readFrames(input, bytes, filter = 'null') {
  const decoder = spawn(
    'ffmpeg',
    [
      '-nostdin',
      '-v',
      'error',
      '-i',
      input,
      '-vf',
      filter,
      '-f',
      'rawvideo',
      '-pix_fmt',
      'rgb24',
      '-',
    ],
    { stdio: ['ignore', 'pipe', 'inherit'] },
  );
  const frame = Buffer.alloc(bytes);
  let filled = 0;
  for await (const chunk of decoder.stdout) {
    let read = 0;
    while (read < chunk.length) {
      const copied = chunk.copy(frame, filled, read);
      read += copied;
      filled += copied;
      if (filled === bytes) {
        yield frame;
        filled = 0;
      }
    }
  }
}

/** Takes RGB frames and writes the files of a clip. */
function createEncoder(name, width, height) {
  const encoder = spawn(
    'ffmpeg',
    [
      ...'-v error -y -f rawvideo -pix_fmt rgb24'.split(' '),
      ...`-s ${width}x${height} -r 60 -i -`.split(' '),
      ...outputs(name, toYuv),
    ],
    { stdio: ['pipe', 'inherit', 'ignore'], ...quiet },
  );
  const closed = once(encoder, 'close');
  return {
    async write(frame) {
      if (!encoder.stdin.write(frame)) {
        await once(encoder.stdin, 'drain');
      }
    },
    async end() {
      encoder.stdin.end();
      const [code] = await closed;
      if (code !== 0) {
        throw new Error(`Could not encode ${name}.`);
      }
    },
  };
}

async function encodeFramed({ name, input, theme }) {
  const tile = TILES[theme];
  const encoder = createEncoder(`${name}.${theme}`, WIDTH, SIZE);
  const blank = Buffer.alloc(WIDTH * SIZE * 3);
  for (let i = 0; i < blank.length; i++) {
    blank[i] = tile[i % 3];
  }
  for await (const frame of readFrames(input, SIZE * SIZE * 3)) {
    const canvas = Buffer.from(blank);
    place(frame, canvas, tile, WHITE[theme]);
    await encoder.write(canvas);
  }
  await encoder.end();
}

/** The Overview page's recording stays as it is. This only makes it small enough to load quickly. */
function encodeOverview({ name, input }) {
  const filter = 'scale=1600:1026:flags=lanczos';
  return run(
    'ffmpeg',
    ['-nostdin', '-v', 'error', '-y', '-i', input, ...outputs(name, filter, 30)],
    quiet,
  );
}

/**
 * The presets recording is four bare screens, edge to edge. Spread them out so the page can draw a
 * phone around each, over the gaps. Keep the numbers in step with `components/preset-phones.tsx`.
 */
function encodePresets(clip) {
  const screens = [0, 1, 2, 3];
  const cells = screens.map(
    (i) => `[s${i}]crop=402:874:${i * 402}:0,pad=474:946:36:36:black[c${i}]`,
  );
  const spread = `split=4${screens.map((i) => `[s${i}]`).join('')};${cells.join(';')};${screens.map((i) => `[c${i}]`).join('')}hstack=4`;
  return run(
    'ffmpeg',
    ['-nostdin', '-v', 'error', '-y', '-i', clip.input, ...outputs(clip.name, spread, 29)],
    quiet,
  );
}

const framed = join(root, 'frame-previews');
const jobs = [
  ...readdirSync(framed)
    // The first one isn't on the site: Overview has its own recording.
    .filter((file) => file.endsWith('_with_frame.mp4') && !file.startsWith('01'))
    .flatMap((file) =>
      Object.keys(TILES).map((theme) => ({
        id: file.slice(0, 2),
        name: file.slice(3).replace('_with_frame.mp4', ''),
        input: join(framed, file),
        theme,
        encode: encodeFramed,
      })),
    ),
  {
    id: '09',
    name: 'presets',
    input: join(root, 'previews/09-presets.mp4'),
    encode: encodePresets,
  },
  {
    id: 'overview',
    name: 'overview',
    input: join(root, 'hero-previews/hero.mp4'),
    encode: encodeOverview,
  },
].filter((job) => !only.length || only.includes(job.id));

mkdirSync(out, { recursive: true });
await Promise.all(
  Array.from({ length: JOBS }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      await job.encode(job);
      console.log(job.name, job.theme ?? '');
    }
  }),
);
