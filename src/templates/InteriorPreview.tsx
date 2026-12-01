import { useRef, useState, type KeyboardEvent } from 'react';
import { LuxuryCanvas } from '../components/LuxuryCanvas';
import {
  buildWhatsAppUrl,
  type ClientPreviewConfig,
  type SignatureOffering,
} from '../data/clients';

interface Props {
  client: ClientPreviewConfig;
}

export function InteriorPreview({ client }: Props) {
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
    <div className="studio-shell">
      <div className="film-grain-overlay" aria-hidden="true" />
      <div className="vignette-overlay vignette-overlay--interior" aria-hidden="true" />

      <header className="studio-topbar rule-draw">
        <span className="studio-eyebrow">{client.eyebrow}</span>
        <span className="studio-location">
          {client.city} · {client.district}
        </span>
      </header>

      <main className="studio-main desktop-split">
        <div className="editorial-col-left">
          <section className="studio-hero">
            <div className="studio-banner">
              <LuxuryCanvas variant="interior" />
              <div className="studio-banner-inner">
                <p className="studio-brand">{client.brandName}</p>
                <div className="headline-mask">
                  <h1 className="studio-headline headline-reveal">{client.headline}</h1>
                </div>
                {client.rating && client.reviewCount !== undefined && (
                  <div className="studio-proof" aria-label="Client rating">
                    <span className="studio-stars">
                      <span aria-hidden="true">★</span> {client.rating}
                    </span>
                    <span>{client.reviewCount.toLocaleString()} client reviews</span>
                  </div>
                )}
              </div>
            </div>

            <p className="studio-sub">{client.subheadline}</p>

            <div className="studio-meta-bar rule-draw">
              <ul className="studio-standards" aria-label="Studio standards">
                {client.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <span className="studio-hours">{client.hours}</span>
            </div>
          </section>
        </div>

        <div className="editorial-col-right">
          <section className="studio-services" aria-label="Project Inquiry Focus">
            <div className="studio-section-bar">
              <h2>Project Inquiry Focus</h2>
              <span>Select to tailor</span>
            </div>

            <div
              className="hairline-list"
              role="radiogroup"
              aria-label="Project focus"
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
                    className={`hairline-row hairline-row--interior${isSelected ? ' is-selected' : ''}`}
                    onClick={() => setSelected(item)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                  >
                    <div className="hairline-row-top">
                      <span className="hairline-title-num">
                        <span className="hairline-idx" aria-hidden="true">
                          0{index + 1}
                        </span>
                        <span className="hairline-title">{item.title}</span>
                      </span>
                      <span className="hairline-spec">{item.durationOrSpec}</span>
                    </div>
                    <p className="hairline-sub">{item.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </section>

          <ul className="studio-concierge-note" aria-label="Studio highlights">
            <li>Architectural Interiors</li>
            <li>Bespoke Materiality</li>
            <li>Direct WhatsApp Studio</li>
          </ul>
        </div>
      </main>

      <footer className="sticky-cta-bar sticky-cta-bar--interior">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-cta whatsapp-cta--interior"
        >
          <span className="cta-label">Book Studio Consultation on WhatsApp</span>
          <span className="cta-sub">
            {selected.title} · {client.displayPhone}
          </span>
        </a>
      </footer>
    </div>
  );
}
