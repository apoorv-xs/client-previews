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

export function ClinicPreview({ client }: Props) {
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
    <div className="atelier-shell">
      <div className="film-grain-overlay" aria-hidden="true" />
      <div className="vignette-overlay vignette-overlay--clinic" aria-hidden="true" />

      <header className="atelier-topbar rule-draw">
        <span className="atelier-brand-tag">{client.eyebrow}</span>
        <span className="atelier-location">
          {client.city} · {client.district}
        </span>
      </header>

      <main className="atelier-main desktop-split">
        <div className="editorial-col-left">
          <section className="atelier-hero">
            <div className="atelier-banner">
              <LuxuryCanvas variant="clinic" />
              <div className="atelier-banner-inner">
                <div className="atelier-identity">
                  <p className="atelier-brand">{client.brandName}</p>
                  <div className="headline-mask">
                    <h1 className="atelier-headline headline-reveal">{client.headline}</h1>
                  </div>
                </div>
                <div className="atelier-score-block" aria-label="Patient rating">
                  {client.rating && client.reviewCount !== undefined ? (
                    <>
                      <span className="atelier-score-num">
                        <span aria-hidden="true">★</span> {client.rating}
                      </span>
                      <span className="atelier-score-label">
                        {client.reviewCount.toLocaleString()} patient reviews
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="atelier-score-num">{client.city}</span>
                      <span className="atelier-score-label">Physician&#8209;led</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <p className="atelier-sub">{client.subheadline}</p>

            <div className="atelier-meta-bar rule-draw">
              <ul className="atelier-standards" aria-label="Clinical standards">
                {client.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <span className="atelier-hours">{client.hours}</span>
            </div>
          </section>
        </div>

        <div className="editorial-col-right">
          <section className="atelier-services" aria-label="Consultation Focus">
            <div className="atelier-section-bar">
              <h2>Consultation Focus</h2>
              <span>Tap to tailor inquiry</span>
            </div>

            <div
              className="hairline-list"
              role="radiogroup"
              aria-label="Consultation focus"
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
                    className={`hairline-row hairline-row--clinic${isSelected ? ' is-selected' : ''}`}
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

          <ul className="atelier-concierge-note" aria-label="Concierge highlights">
            <li>GMC&#8209;Registered Doctors</li>
            <li>Discreet Mayfair Concierge</li>
            <li>Private Consultations</li>
          </ul>
        </div>
      </main>

      <footer className="sticky-cta-bar sticky-cta-bar--clinic">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-cta whatsapp-cta--clinic"
        >
          <span className="cta-label">Book Consultation via WhatsApp</span>
          <span className="cta-sub">
            {selected.title} · {client.displayPhone}
          </span>
        </a>
      </footer>
    </div>
  );
}
