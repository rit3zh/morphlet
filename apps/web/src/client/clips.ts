import { get, reducedMotion } from './dom.ts';
import { setIcon } from './icons.ts';

/** Start fetching a recording this far before it scrolls into view. */
const LOAD_MARGIN = '800px 0px';

/** Shows on a playback button what pressing it will do. */
function showPlaying(button: HTMLElement, playing: boolean): void {
  button.toggleAttribute('data-paused', !playing);
  button.setAttribute('aria-label', playing ? 'Pause' : 'Play');
  setIcon(button, !playing);
}

/**
 * Plays each recording while it's on screen. The one for the other theme is hidden, never counts as
 * on screen, and so isn't loaded until someone switches. Returns a function that stops watching.
 */
function startClips(root: ParentNode): () => void {
  const loader = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          get<HTMLVideoElement>(entry.target, 'video').preload = 'auto';
          loader.unobserve(entry.target);
        }
      }
    },
    { rootMargin: LOAD_MARGIN },
  );
  const observers = [loader];

  for (const clip of root.querySelectorAll<HTMLElement>('[data-clip]')) {
    const video = get<HTMLVideoElement>(clip, 'video');
    const button = get(clip, '[data-playback]');
    // Once someone uses the button, scrolling leaves the recording alone.
    let manual = reducedMotion.matches;

    function play(): void {
      // Can be refused, in low power mode for example. The button still works then.
      video.play().catch(() => showPlaying(button, !video.paused));
    }

    video.addEventListener('play', () => showPlaying(button, true));
    video.addEventListener('pause', () => showPlaying(button, false));
    button.addEventListener('click', () => {
      manual = true;
      if (video.paused) {
        play();
      } else {
        video.pause();
      }
    });
    if (manual) {
      showPlaying(button, false);
    }

    const player = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !manual) {
          play();
        } else if (!entry?.isIntersecting) {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    loader.observe(clip);
    player.observe(clip);
    observers.push(player);
  }

  return () => {
    for (const observer of observers) {
      observer.disconnect();
    }
  };
}

export { startClips };
