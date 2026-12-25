import { EditorialShowcase, type EditorialTheme } from '../components/EditorialShowcase';
import type { ClientPreviewConfig } from '../data/clients';

interface Props {
  client: ClientPreviewConfig;
}

const HOTEL_SLUGS = new Set(['velvet-stay-jaipur', 'casa-branca-resort']);

const BCANTI_SLUGS = new Set(['bcanti-varkala-3d-resort']);

const SRIJIT_SLUGS = new Set(['srijit-srinivas-spatial-arch']);

const SAAS_SLUGS = new Set(['techstas-3d-saas-hero']);

const CAFE_SLUGS = new Set([
  'atariyaa-jaipur',
  'cornerstone-jaipur',
  'messy-door-jaipur',
  'oree-jaipur',
  'brewvana-jaipur',
]);

const HOTEL_THEME: EditorialTheme = {
  shellClass: 'ed-theme-hospitality',
  canvasVariant: 'interior',
  heroImage: './photos/hotel-hero.webp',
  galleryImages: [
    { src: './photos/hotel-detail-1.webp', caption: 'Private Reception & Lounge' },
    { src: './photos/hotel-detail-2.webp', caption: 'Curated Boutique Suites' },
  ],
  sectionTitle: 'Suites & Direct Stays',
  detailsKicker: 'PROPERTY DETAILS',
  ratingFallbackLabel: 'Direct Booking',
  ctaLabel: 'Book Direct on WhatsApp',
};

const CAFE_THEME: EditorialTheme = {
  shellClass: 'ed-theme-hospitality',
  canvasVariant: 'interior',
  heroImage: './photos/cafe-hero.webp',
  galleryImages: [
    { src: './photos/cafe-detail-1.webp', caption: 'Single-Origin Pour & Latte' },
    { src: './photos/cafe-detail-2.webp', caption: 'Freshly Baked & Plates' },
  ],
  sectionTitle: 'Reservations & Menu',
  detailsKicker: 'CAFE & HOURS',
  ratingFallbackLabel: 'Direct Table',
  ctaLabel: 'Reserve on WhatsApp',
};

const INTERIOR_THEME: EditorialTheme = {
  shellClass: 'ed-theme-interior',
  canvasVariant: 'interior',
  heroImage: './photos/interior-hero.webp',
  galleryImages: [
    { src: './photos/interior-detail-1.webp', caption: 'Bespoke Wood & Stone' },
    { src: './photos/interior-detail-2.webp', caption: 'Architectural Courtyard Craft' },
  ],
  sectionTitle: 'Spaces & Scope',
  detailsKicker: 'ATELIER DETAILS',
  ratingFallbackLabel: 'Turnkey Studio',
  ctaLabel: 'Book Studio Call',
};

const BCANTI_THEME: EditorialTheme = {
  shellClass: 'ed-theme-hospitality',
  canvasVariant: 'interior',
  heroImage: './photos/bcanti-hero.webp',
  galleryImages: [
    { src: './photos/hotel-detail-1.webp', caption: 'Cliffside Lounge & Reception' },
    { src: './photos/hotel-detail-2.webp', caption: 'Coastal Suites & Ayurveda Sanctuary' },
  ],
  sectionTitle: 'Suites & Direct Stays',
  detailsKicker: 'Property details',
  ratingFallbackLabel: 'Direct Booking',
  ctaLabel: 'Book Direct on WhatsApp',
};

const SRIJIT_THEME: EditorialTheme = {
  shellClass: 'ed-theme-interior',
  canvasVariant: 'interior',
  heroImage: './photos/srijit-srinivas-hero.webp',
  galleryImages: [
    { src: './photos/interior-detail-1.webp', caption: 'Laterite, Teakwood & Natural Light' },
    { src: './photos/interior-detail-2.webp', caption: 'Courtyard Spatial Craft' },
  ],
  sectionTitle: 'Spaces & Scope',
  detailsKicker: 'Studio details',
  ratingFallbackLabel: 'Turnkey Studio',
  ctaLabel: 'Book Studio Call',
};

const SAAS_THEME: EditorialTheme = {
  shellClass: 'ed-theme-interior',
  canvasVariant: 'interior',
  heroImage: './photos/techstas-hero.webp',
  galleryImages: [
    { src: './photos/techstas-detail-1.webp', caption: 'Modular Cloud & ERP Topology' },
    { src: './photos/techstas-detail-2.webp', caption: 'Technopark Delivery Hub' },
  ],
  sectionTitle: 'AI & SaaS Capabilities',
  detailsKicker: 'Engineering studio',
  ratingFallbackLabel: '60 FPS Interactive',
  ctaLabel: 'Book Demo on WhatsApp',
};

export function InteriorPreview({ client }: Props) {
  let theme = INTERIOR_THEME;
  if (BCANTI_SLUGS.has(client.slug)) theme = BCANTI_THEME;
  else if (SRIJIT_SLUGS.has(client.slug)) theme = SRIJIT_THEME;
  else if (HOTEL_SLUGS.has(client.slug)) theme = HOTEL_THEME;
  else if (SAAS_SLUGS.has(client.slug)) theme = SAAS_THEME;
  else if (CAFE_SLUGS.has(client.slug)) theme = CAFE_THEME;
  return <EditorialShowcase client={client} theme={theme} />;
}
