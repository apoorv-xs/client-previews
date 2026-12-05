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
  ratingFallbackLabel: string;
  ctaLabel: string;
}

interface Props {
  client: ClientPreviewConfig;
  theme: EditorialTheme;
}

export function EditorialShowcase({ client, theme }: Props) {
  const [selected, setSelected] = useState<SignatureOffering>(client.offerings[0]);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const whatsappUrl = buildWhatsAppUrl(client, selected);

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
              PRIVATE CONCEPT FOR {client.brandName.toUpperCase()}
            </span>
            <span className="ed-location-pill">
              {client.city} &middot; {client.district}
            </span>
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

            <a href="#ed-curated" className="ed-scroll-cue">
              Scroll to Explore &darr;
            </a>
          </div>
        </section>

        {/* Sections 2 - 4: Interactive Widget, Curated Gallery, Standards */}
        <main id="ed-curated" className="ed-body editorial-col-right">
          {/* Section 2: Interactive Touch Selector */}
          <section className="ed-section" aria-label={theme.sectionTitle}>
            <div className="ed-section-head">
              <span className="ed-section-kicker">01 // TAILORED EXPERIENCE</span>
              <h2 className="ed-section-title">{theme.sectionTitle}</h2>
              <p className="ed-section-note">
                Select an option below to customize your WhatsApp inquiry.
              </p>
            </div>

            <div
              className="ed-tabs"
              role="radiogroup"
              aria-label={theme.sectionTitle}
            >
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
                &ldquo;{client.prefilledInquiry} ({selected.title})&rdquo;
              </p>
            </div>
          </section>

          {/* Section 3: 2-Column Curated Visual Gallery */}
          <section className="ed-section" aria-label="Curated Visual Gallery">
            <div className="ed-section-head">
              <span className="ed-section-kicker">02 // MATERIAL &amp; ATMOSPHERE</span>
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

          {/* Section 4: Highlights, Hours & Studio Footnote */}
          <section className="ed-section ed-standards-section" aria-label="Standards and Hours">
            <div className="ed-section-head">
              <span className="ed-section-kicker">03 // ATELIER DETAILS</span>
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
                <p className="ed-info-val">
                  {client.district}, {client.city}
                </p>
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
          </section>
        </main>
      </div>

      {/* Sticky Bottom Glassmorphic WhatsApp CTA Bar */}
      <div className="sticky-cta-bar ed-sticky-bar">
        <div className="ed-sticky-meta">
          <span className="ed-sticky-brand">{client.brandName}</span>
          <span className="ed-sticky-selected">{selected.title}</span>
        </div>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-cta ed-wa-btn"
        >
          {theme.ctaLabel}
        </a>
      </div>
    </div>
  );
}
