import { Icon } from '../components/icon.tsx';
import { Layout } from '../components/layout.tsx';
import { Tray } from '../components/tray.tsx';
import { site } from '../config/site.ts';

function HomePage({ stars }: { stars?: string | undefined }) {
  return (
    <Layout title={site.title} bare>
      <main class="home">
        <h1>{site.name}</h1>
        <p>A morphing tray component for React Native.</p>
        <div class="actions">
          <Tray />
          <a href={site.repo} class="pill quiet" data-hover-icon>
            <Icon name="github" />
            GitHub
            {stars && (
              <span class="stars">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                {stars}
                <span class="sr">stars</span>
              </span>
            )}
          </a>
        </div>
        <a href="/docs" class="more">
          Documentation
        </a>
      </main>
    </Layout>
  );
}

export { HomePage };
