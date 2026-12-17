import { EditorialShowcase, type EditorialTheme } from '../components/EditorialShowcase';
import type { ClientPreviewConfig } from '../data/clients';

interface Props {
  client: ClientPreviewConfig;
}

const COUTURE_SLUGS = new Set([
  'bombay-boutique-jaipur',
  'sakhi-jaipur',
  'tatvam-vas',
  'brkesiya-jaipur',
  'southloom-3d-kasavu-showcase',
]);

const JEWELLERY_THEME: EditorialTheme = {
  shellClass: 'ed-theme-jewellery',
  canvasVariant: 'jewellery',
  heroImage: './photos/jewellery-hero.webp',
  galleryImages: [
    { src: './photos/jewellery-detail-1.webp', caption: 'Handcrafted Atelier Setting' },
    { src: './photos/jewellery-detail-2.webp', caption: 'Private Viewing & Sizing' },
  ],
  sectionTitle: 'Signature Pieces',
  detailsKicker: 'ATELIER DETAILS',
  ratingFallbackLabel: 'Private Atelier',
  ctaLabel: 'Inquire on WhatsApp',
};

const COUTURE_THEME: EditorialTheme = {
  shellClass: 'ed-theme-couture',
  canvasVariant: 'clinic',
  heroImage: './photos/couture-hero.webp',
  galleryImages: [
    { src: './photos/couture-detail-1.webp', caption: 'Hand-Embroidered Zardozi' },
    { src: './photos/couture-detail-2.webp', caption: 'Heirloom Silk & Trousseau' },
  ],
  sectionTitle: 'Bridal & Trousseau',
  detailsKicker: 'BOUTIQUE DETAILS',
  ratingFallbackLabel: 'Private Fittings',
  ctaLabel: 'Book Fitting on WhatsApp',
};

export function JewelleryPreview({ client }: Props) {
  const theme = COUTURE_SLUGS.has(client.slug) ? COUTURE_THEME : JEWELLERY_THEME;
  return <EditorialShowcase client={client} theme={theme} />;
}
