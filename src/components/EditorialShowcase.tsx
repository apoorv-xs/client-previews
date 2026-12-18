import { useRef, useState, type KeyboardEvent } from 'react';
import { LuxuryCanvas } from './LuxuryCanvas';
import {
  buildWhatsAppUrl,
  type ClientPreviewConfig,
  type SignatureOffering,
} from '../data/clients';

export interface EditorialTheme {
  shellClass: string;
  canvasVariant: 'clinic' | 'jewellery' | 'interior';
  heroImage: string;
  galleryImages: readonly [
    { src: string; caption: string },
    { src: string; caption: string },
  ];
  sectionTitle: string;
  detailsKicker: string;
  ratingFallbackLabel: string;
  ctaLabel: string;
  clientEmail?: string;
}

interface Props {
  client: ClientPreviewConfig;
  theme: EditorialTheme;
}

function formatLocation(city: string, district: string): string {
  const cleanDistrict = district.replace(/\s*·\s*(JAI|DXB|RAJ)$/i, '').trim();
  if (cleanDistrict.toLowerCase() === city.toLowerCase()) return city;
  return `${city} · ${cleanDistrict}`;
}

export function EditorialShowcase({ client, theme }: Props) {
  const [selected, setSelected] = useState<SignatureOffering>(client.offerings[0]);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inquiryBody =
    selected.whatsappText ?? `${client.prefilledInquiry} (${selected.title})`;
  const ctaUrl = theme.clientEmail
    ? `mailto:${theme.clientEmail}?subject=${encodeURIComponent(`${client.brandName} — ${selected.title}`)}&body=${encodeURIComponent(inquiryBody)}`
    : buildWhatsAppUrl(client, selected);
  const locationLabel = formatLocation(client.city, client.district);

  const ownerClaimText =
    client.city === 'Jaipur'
      ? `Hi Apoorv, I saw the private preview you built for ${client.brandName} and want to launch it live on our domain (Rs. 15,000 / 48h).`
      : `Hi Apoorv, I saw the private preview you built for ${client.brandName} and would like to launch it live on our custom domain in 48h.`;
  const ownerClaimUrl = `https://wa.me/917012945209?text=${encodeURIComponent(ownerClaimText)}`;

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = client.offerings.length;
    let next = -1;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (index + 1) % count;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (index - 1 + count) % count;
    if (next >= 0) {
      e.preventDefault();
      setSelected(client.offerings[next]);
      optionRefs.current[next]?.focus();
    }
  };

  return (
    <div className={`ed-shell ${theme.shellClass}`}>
      <div className="film-grain-overlay" aria-hidden="true" />

      <div className="ed-desktop-grid">
        {/* Section 1: Full-Bleed 100svh Editorial Hero */}
        <section className="ed-hero editorial-col-left" aria-label={client.brandName}>
          <img
            src={theme.heroImage}
            alt={`${client.brandName} editorial showcase`}
            className="ed-hero-img"
            decoding="async"
            fetchPriority="high"
          />
          <LuxuryCanvas variant={theme.canvasVariant} />
          <div className="ed-hero-scrim" aria-hidden="true" />

          <header className="ed-topbar">
            <span className="ed-concept-pill">
              Preview &middot; {client.stickyLabel ?? client.brandName}
            </span>
            <span className="ed-location-pill">{locationLabel}</span>
          </header>

          <div className="ed-hero-content">
            <div className="ed-rating-pill" aria-label="Verified reputation">
              {client.rating && client.reviewCount !== undefined ? (
                <>
                  <span aria-hidden="true">&#9733;</span> {client.rating} &middot;{' '}
                  {client.reviewCount.toLocaleString()} Google Reviews
                </>
              ) : (
                <>
                  {client.city} &middot; {theme.ratingFallbackLabel}
                </>
              )}
            </div>

            <p className="ed-eyebrow">{client.eyebrow}</p>
            <h1 className="ed-headline">{client.headline}</h1>
            <p className="ed-subheadline">{client.subheadline}</p>

            <button
              type="button"
              className="ed-scroll-cue"
              style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
              onClick={() => {
                document.getElementById('ed-curated')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Scroll to Explore &darr;
            </button>
          </div>
        </section>

        {/* Sections 2 - 4: Interactive Widget, Curated Gallery, Standards & Claim */}
        <main id="ed-curated" className="ed-body editorial-col-right">
          {/* Section 2: Interactive Touch Selector */}
          <section className="ed-section" aria-label={theme.sectionTitle}>
            <div className="ed-section-head">
              <h2 className="ed-section-title">{theme.sectionTitle}</h2>
              <p className="ed-section-note">
                Select an option below to customize your WhatsApp inquiry.
              </p>
            </div>

            <div className="ed-tabs" role="radiogroup" aria-label={theme.sectionTitle}>
              {client.offerings.map((item, index) => {
                const isSelected = item.id === selected.id;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      optionRefs.current[index] = el;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    className={`ed-tab-card${isSelected ? ' is-selected' : ''}`}
                    onClick={() => setSelected(item)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                  >
                    <div className="ed-tab-top">
                      <span className="ed-tab-num">0{index + 1}</span>
                      <span className="ed-tab-spec">{item.durationOrSpec}</span>
                    </div>
                    <div className="ed-tab-title">{item.title}</div>
                    <p className="ed-tab-sub">{item.subtitle}</p>
                  </button>
                );
              })}
            </div>

            <div className="ed-inquiry-preview">
              <span className="ed-inquiry-label">Prefilled WhatsApp Inquiry</span>
              <p className="ed-inquiry-text">
                &ldquo;
                {selected.whatsappText ?? `${client.prefilledInquiry} (${selected.title})`}
                &rdquo;
              </p>
            </div>
          </section>

          {/* Section 3: 2-Column Curated Visual Gallery */}
          <section className="ed-section" aria-label="Curated Visual Gallery">
            <div className="ed-section-head">
              <h2 className="ed-section-title">Curated Details</h2>
            </div>

            <div className="ed-gallery-grid">
              {theme.galleryImages.map((img) => (
                <figure key={img.src} className="ed-gallery-card">
                  <img
                    src={img.src}
                    alt={`${client.brandName} - ${img.caption}`}
                    className="ed-gallery-img"
                    loading="eager"
                    decoding="async"
                  />
                  <figcaption className="ed-gallery-cap">{img.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* Section 4: Vertical Details & Owner-Claim Card */}
          <section className="ed-section ed-standards-section" aria-label="Details and Hours">
            <div className="ed-section-head">
              <h2 className="ed-section-title">{client.brandName}</h2>
            </div>

            <ul className="ed-highlights">
              {client.highlights.map((h) => (
                <li key={h} className="ed-highlight-pill">
                  {h}
                </li>
              ))}
            </ul>

            <div className="ed-info-box">
              <div>
                <span className="ed-info-label">Location</span>
                <p className="ed-info-val">{locationLabel}</p>
              </div>
              <div>
                <span className="ed-info-label">Hours</span>
                <p className="ed-info-val">{client.hours}</p>
              </div>
              <div>
                <span className="ed-info-label">Direct Desk</span>
                <p className="ed-info-val">{client.displayPhone}</p>
              </div>
            </div>

            <aside className="ed-claim-card" aria-label="Claim this concept">
              <span className="ed-claim-kicker">Launch this preview</span>
              <p className="ed-claim-copy">
                {client.city === 'Jaipur'
                  ? `Private preview built for ${client.brandName}. Launch live on your domain with your real photos & 1-tap WhatsApp booking in 48 hours: Rs. 15,000 one-time, zero monthly fees.`
                  : `Private preview built for ${client.brandName}. Launch live on your custom domain with your real photos & 1-tap WhatsApp booking in 48 hours.`}
              </p>
              <a
                href={ownerClaimUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-claim-btn"
              >
                Launch This Site in 48h &rarr;
              </a>
            </aside>
          </section>
        </main>
      </div>

      {/* Sticky Bottom Glassmorphic WhatsApp CTA Bar */}
      <div className="ed-sticky-bar">
        <div className="ed-sticky-meta">
          <span className="ed-sticky-brand">{client.stickyLabel ?? client.brandName}</span>
          <span className="ed-sticky-selected">{selected.title}</span>
        </div>
        <a
          href={ctaUrl}
          target={theme.clientEmail ? undefined : '_blank'}
          rel={theme.clientEmail ? undefined : 'noopener noreferrer'}
          className="ed-wa-btn"
        >
          <span>{theme.ctaLabel}</span>
        </a>
      </div>
    </div>
  );
}
