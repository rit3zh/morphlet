import { Layout } from '../components/layout.tsx';
import { site } from '../config/site.ts';

function NotFoundPage() {
  return (
    <Layout title={`Not found · ${site.name}`}>
      <main class="lost">
        <h1>Not found</h1>
        <p>There’s no page here.</p>
        <a href="/docs" class="pill">
          Open the docs
        </a>
      </main>
    </Layout>
  );
}

export { NotFoundPage };
