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

const ROMAN = ['I', 'II', 'III'] as const;

export function JewelleryPreview({ client }: Props) {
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
    <div className="maison-shell">
      <div className="film-grain-overlay" aria-hidden="true" />
      <div className="vignette-overlay vignette-overlay--jewellery" aria-hidden="true" />

      <header className="maison-topbar rule-draw">
        <span className="maison-eyebrow">{client.eyebrow}</span>
        <span className="maison-district">
          {client.city} · {client.district}
        </span>
      </header>

      <main className="maison-main desktop-split">
        <div className="editorial-col-left">
          <section className="maison-lookbook">
            <div className="maison-lookbook-copy">
              <p className="maison-brand">{client.brandName}</p>
              <div className="headline-mask">
                <h1 className="maison-headline headline-reveal">{client.headline}</h1>
              </div>
              {client.rating && client.reviewCount !== undefined && (
                <div className="maison-proof" aria-label="Client rating">
                  <span className="maison-stars">
                    <span aria-hidden="true">★</span> {client.rating}
                  </span>
                  <span>{client.reviewCount.toLocaleString()} verified reviews</span>
                </div>
              )}
            </div>

            <div className="maison-gem-box" aria-hidden="true">
              <LuxuryCanvas variant="jewellery" />
            </div>
          </section>

          <p className="maison-sub">{client.subheadline}</p>

          <div className="maison-meta-strip rule-draw">
            <ul className="maison-standards" aria-label="Atelier standards">
              {client.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <span className="maison-hours">{client.hours}</span>
          </div>
        </div>

        <div className="editorial-col-right">
          <section className="maison-services" aria-label="Private Viewing Focus">
            <div className="maison-section-bar">
              <h2>Private Viewing Focus</h2>
              <span>Select to tailor</span>
            </div>

            <div
              className="hairline-list"
              role="radiogroup"
              aria-label="Appointment focus"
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
                    className={`hairline-row hairline-row--jewellery${isSelected ? ' is-selected' : ''}`}
                    onClick={() => setSelected(item)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                  >
                    <div className="hairline-row-top">
                      <span className="hairline-title-num">
                        <span className="hairline-roman" aria-hidden="true">
                          {ROMAN[index] ?? index + 1}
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

          <ul className="maison-concierge-note" aria-label="Concierge highlights">
            <li>Private Salon Concierge</li>
            <li>Insured UAE Delivery</li>
            <li>Direct WhatsApp Desk</li>
          </ul>
        </div>
      </main>

      <footer className="sticky-cta-bar sticky-cta-bar--jewellery">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-cta whatsapp-cta--jewellery"
        >
          <span className="cta-label">Book Private Viewing on WhatsApp</span>
          <span className="cta-sub">
            {selected.title} · {client.displayPhone}
          </span>
        </a>
      </footer>
    </div>
  );
}
