import { EditorialShowcase, type EditorialTheme } from '../components/EditorialShowcase';
import type { ClientPreviewConfig } from '../data/clients';

interface Props {
  client: ClientPreviewConfig;
}

const JEWELLERY_THEME: EditorialTheme = {
  shellClass: 'ed-theme-jewellery',
  canvasVariant: 'jewellery',
  heroImage: './photos/jewellery-hero.webp',
  galleryImages: [
    { src: './photos/jewellery-detail-1.webp', caption: 'Handcrafted Atelier Setting' },
    { src: './photos/jewellery-detail-2.webp', caption: 'Private Viewing & Sizing' },
  ],
  sectionTitle: 'Signature Pieces',
  ratingFallbackLabel: 'Private Atelier',
  ctaLabel: 'Inquire on WhatsApp',
};

export function JewelleryPreview({ client }: Props) {
  return <EditorialShowcase client={client} theme={JEWELLERY_THEME} />;
}
