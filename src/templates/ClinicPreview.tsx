import { EditorialShowcase, type EditorialTheme } from '../components/EditorialShowcase';
import type { ClientPreviewConfig } from '../data/clients';

interface Props {
  client: ClientPreviewConfig;
}

const CLINIC_THEME: EditorialTheme = {
  shellClass: 'ed-theme-clinic',
  canvasVariant: 'clinic',
  heroImage: './photos/clinic-hero.webp',
  galleryImages: [
    { src: './photos/clinic-detail-1.webp', caption: 'Private Consultation Suite' },
    { src: './photos/clinic-detail-2.webp', caption: 'Travertine & Brass Reception' },
  ],
  sectionTitle: 'Consultation Focus',
  ratingFallbackLabel: 'Doctor-Led Practice',
  ctaLabel: 'Book on WhatsApp',
};

export function ClinicPreview({ client }: Props) {
  return <EditorialShowcase client={client} theme={CLINIC_THEME} />;
}
