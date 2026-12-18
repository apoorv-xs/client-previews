import { useEffect, useState } from 'react';
import { CLIENTS, getClientBySlug } from './data/clients';
import { ClinicPreview } from './templates/ClinicPreview';
import { InteriorPreview } from './templates/InteriorPreview';
import { JewelleryPreview } from './templates/JewelleryPreview';

function safeDecode(raw: string): string | null {
  try {
    return decodeURIComponent(raw);
  } catch {
    return null;
  }
}

function extractPreviewSlug(): string | null {
  const hashMatch = window.location.hash.match(/^#\/preview\/([^/?#]+)/);
  if (hashMatch) return safeDecode(hashMatch[1]);

  const pathMatch = window.location.pathname.match(/^\/preview\/([^/?#]+)/);
  if (pathMatch) return safeDecode(pathMatch[1]);

  return null;
}

export function App() {
  const [slug, setSlug] = useState<string | null>(() => extractPreviewSlug());

  useEffect(() => {
    const sync = () => {
      const next = extractPreviewSlug();
      setSlug(next);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  if (slug) {
    const client = getClientBySlug(slug);
    if (!client) {
      return (
        <div className="directory-shell">
          <main className="directory-card">
            <p className="directory-eyebrow">Preview Not Found</p>
            <h1>No preview configured for &ldquo;{slug}&rdquo;</h1>
            <p className="directory-copy">
              Choose one of the active bespoke client previews below.
            </p>
            <div className="directory-links">
              {CLIENTS.map((c) => (
                <a
                  key={c.slug}
                  href={`#/preview/${c.slug}`}
                  className="directory-link"
                >
                  <span className="directory-brand">{c.brandName}</span>
                  <span className="directory-meta">{c.eyebrow}</span>
                </a>
              ))}
            </div>
          </main>
        </div>
      );
    }

    if (client.category === 'jewellery') {
      return <JewelleryPreview key={client.slug} client={client} />;
    }
    if (client.category === 'interior') {
      return <InteriorPreview key={client.slug} client={client} />;
    }
    return <ClinicPreview key={client.slug} client={client} />;
  }

  return (
    <div className="directory-shell">
      <main className="directory-card">
        <p className="directory-eyebrow">Client Preview Kit</p>
        <h1>Bespoke Mobile-First Luxury Previews</h1>
        <p className="directory-copy">
          Select a pre-seeded client concept to inspect the 375px mobile experience and
          1-tap WhatsApp booking flow.
        </p>
        <nav className="directory-links" aria-label="Client previews">
          {CLIENTS.map((c) => (
            <a
              key={c.slug}
              href={`#/preview/${c.slug}`}
              className="directory-link"
            >
              <span className="directory-brand">{c.brandName}</span>
              <span className="directory-meta">
                {c.eyebrow}
                {c.rating && c.reviewCount !== undefined
                  ? ` · ${c.rating}★ (${c.reviewCount.toLocaleString()})`
                  : ` · ${c.city}`}
              </span>
            </a>
          ))}
        </nav>
      </main>
    </div>
  );
}

export default App;
