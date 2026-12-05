import { EditorialShowcase, type EditorialTheme } from '../components/EditorialShowcase';
import type { ClientPreviewConfig } from '../data/clients';

interface Props {
  client: ClientPreviewConfig;
}

const HOSPITALITY_SLUGS = new Set([
  'velvet-stay-jaipur',
  'atariyaa-jaipur',
  'cornerstone-jaipur',
  'messy-door-jaipur',
  'oree-jaipur',
  'brewvana-jaipur',
]);

export function InteriorPreview({ client }: Props) {
  const isHospitality = HOSPITALITY_SLUGS.has(client.slug);
  const theme: EditorialTheme = {
    shellClass: isHospitality ? 'ed-theme-hospitality' : 'ed-theme-interior',
    canvasVariant: 'interior',
    heroImage: isHospitality ? './photos/cafe-hero.webp' : './photos/interior-hero.webp',
    galleryImages: [
      {
        src: './photos/interior-detail-1.webp',
        caption: isHospitality ? 'Warm Evening Lounge' : 'Bespoke Limewash & Stone',
      },
      {
        src: './photos/interior-detail-2.webp',
        caption: isHospitality ? 'Direct Table & Suite Desk' : 'Turnkey Material Palette',
      },
    ],
    sectionTitle: isHospitality ? 'Reservations & Spaces' : 'Spaces & Scope',
    ratingFallbackLabel: isHospitality ? 'Direct Booking' : 'Turnkey Studio',
    ctaLabel: isHospitality ? 'Reserve on WhatsApp' : 'Book Studio Call',
  };

  return <EditorialShowcase client={client} theme={theme} />;
}
