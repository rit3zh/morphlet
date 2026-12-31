import { startClips } from './clips.ts';
import { startCopyButtons } from './copy.ts';
import { startHoverIcons } from './hover.ts';
import { startRail } from './rail.ts';
import { startRouter } from './router.ts';
import { startThemeToggle } from './theme.ts';
import { startToc } from './toc.ts';
import { startTray } from './tray.ts';

/** Starts what's on the current page. The router runs it again for each page it shows. */
function mount(): () => void {
  const stopClips = startClips(document);
  const stopToc = startToc();
  startCopyButtons(document);

  return () => {
    stopClips();
    stopToc();
  };
}

startThemeToggle();
startRail();
startTray();
startHoverIcons();
startRouter(mount);
