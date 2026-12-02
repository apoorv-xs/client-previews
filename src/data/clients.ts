export type ClientCategory = 'jewellery' | 'clinic' | 'interior';

export interface SignatureOffering {
  id: string;
  title: string;
  subtitle: string;
  durationOrSpec: string;
}

export interface ClientPreviewConfig {
  slug: string;
  category: ClientCategory;
  brandName: string;
  eyebrow: string;
  city: string;
  district: string;
  headline: string;
  subheadline: string;
  phone: string;
  displayPhone: string;
  whatsappDigits: string;
  prefilledInquiry: string;
  rating?: string;
  reviewCount?: number;
  hours: string;
  highlights: readonly string[];
  offerings: readonly SignatureOffering[];
}

export const CLIENTS: readonly ClientPreviewConfig[] = [
  {
    slug: 'glamour-dubai',
    category: 'jewellery',
    brandName: 'Glamour Dubai',
    eyebrow: 'Fine Jewellery',
    city: 'Dubai',
    district: 'Gold & Diamond Park',
    headline: 'Heirloom Brilliance, Fitted in Private.',
    subheadline:
      'GIA\u2011certified solitaires, 18k bespoke settings, and same\u2011day private viewings.',
    phone: '+971568747304',
    displayPhone: '+971 56 874 7304',
    whatsappDigits: '971568747304',
    prefilledInquiry:
      'Hello Glamour Dubai, I would like to book a private viewing for bespoke fine jewellery.',
    rating: '5.0',
    reviewCount: 772,
    hours: 'Daily · 10:00–22:00 GST',
    highlights: ['GIA Certified', '18k & Platinum', 'Private Suite'],
    offerings: [
      {
        id: 'solitaire',
        title: 'Bespoke Solitaire',
        subtitle: 'VVS1\u2011IF diamonds with custom CAD setting review',
        durationOrSpec: '45 min suite',
      },
      {
        id: 'bridal',
        title: 'Bridal & High Jewellery',
        subtitle: 'Matched tennis bracelets, emerald suites & heirloom resets',
        durationOrSpec: 'Same\u2011day sizing',
      },
      {
        id: 'concierge',
        title: 'VIP Concierge',
        subtitle: 'Live stone videos, insured UAE delivery & valuation',
        durationOrSpec: 'Instant reply',
      },
    ],
  },
  {
    slug: 'saimari-london',
    category: 'clinic',
    brandName: 'Saimari London',
    eyebrow: 'Aesthetic Clinic',
    city: 'London',
    district: 'Knightsbridge · SW1',
    headline: 'Refined Precision, Unhurried Care.',
    subheadline:
      'Doctor\u2011led skin longevity, regenerative injectables, and subtle facial balancing.',
    phone: '+447365370935',
    displayPhone: '+44 7365 370935',
    whatsappDigits: '447365370935',
    prefilledInquiry:
      'Hello Saimari London, I would like to book a private aesthetic consultation.',
    rating: '4.9',
    reviewCount: 278,
    hours: 'Mon–Sat · 09:30–19:30 GMT',
    highlights: ['Doctor-Led', 'Natural Results', 'Knightsbridge'],
    offerings: [
      {
        id: 'facial-balance',
        title: 'Facial Balancing',
        subtitle: 'Anatomical assessment with micro-dosed hyaluronic precision',
        durationOrSpec: '45 min · Doctor\u2011led',
      },
      {
        id: 'biostimulators',
        title: 'Polynucleotides',
        subtitle: 'Collagen remodelling, under-eye & barrier restoration',
        durationOrSpec: '30 min · No downtime',
      },
      {
        id: 'skin-plan',
        title: 'Skin Diagnostic',
        subtitle: 'Medical-grade peel & personalised prescription protocol',
        durationOrSpec: 'Priority slot',
      },
    ],
  },
  {
    slug: 'flawless-dubai',
    category: 'jewellery',
    brandName: 'Flawless Diamonds Dubai',
    eyebrow: 'Fine Jewellery',
    city: 'Dubai',
    district: 'Gold & Diamond Park',
    headline: 'Certified Brilliance, Crafted to Order.',
    subheadline:
      'Loose GIA diamonds, bespoke engagement rings, and private Dubai atelier viewings.',
    phone: '+971505634850',
    displayPhone: '+971 50 563 4850',
    whatsappDigits: '971505634850',
    prefilledInquiry:
      'Hello Flawless Diamonds Dubai, I would like to book a private diamond consultation.',
    rating: '5.0',
    reviewCount: 1019,
    hours: 'Daily · 10:00–22:00 GST',
    highlights: ['GIA Certified', 'Custom CAD', 'Private Salon'],
    offerings: [
      {
        id: 'engagement',
        title: 'Bespoke Engagement',
        subtitle: 'Hand\u2011selected D\u2013F diamonds set in 18k gold or platinum',
        durationOrSpec: '45 min consult',
      },
      {
        id: 'loose-stones',
        title: 'Loose GIA Stones',
        subtitle: 'Compare certified cuts under loupe with transparent pricing',
        durationOrSpec: 'Private viewing',
      },
      {
        id: 'concierge',
        title: 'WhatsApp Concierge',
        subtitle: 'High\u2011res stone videos, sizing & insured UAE delivery',
        durationOrSpec: 'Instant reply',
      },
    ],
  },
  {
    slug: 'dona-dubai',
    category: 'jewellery',
    brandName: 'Dona Jewellery Dubai',
    eyebrow: 'Fine Jewellery',
    city: 'Dubai',
    district: 'Gold & Diamond Park',
    headline: 'Modern Heirloom Gold, Made Personal.',
    subheadline:
      '18k & 21k signature pieces, bridal sets, and bespoke commissions in Dubai.',
    phone: '+971569799649',
    displayPhone: '+971 56 979 9649',
    whatsappDigits: '971569799649',
    prefilledInquiry:
      'Hello Dona Jewellery Dubai, I would like to inquire about a private jewellery viewing.',
    rating: '5.0',
    reviewCount: 26,
    hours: 'Daily · 10:00–22:00 GST',
    highlights: ['18k & 21k Gold', 'Bespoke Sets', 'Dubai Atelier'],
    offerings: [
      {
        id: 'signature-gold',
        title: 'Signature Gold Sets',
        subtitle: 'Contemporary 18k & 21k necklaces, bangles & cuffs',
        durationOrSpec: '30 min viewing',
      },
      {
        id: 'bridal-commission',
        title: 'Bridal Commissions',
        subtitle: 'Custom\u2011fitted wedding suites tailored to your timeline',
        durationOrSpec: 'Bespoke fit',
      },
      {
        id: 'concierge',
        title: 'Direct WhatsApp Desk',
        subtitle: 'Live piece videos, weight quotes & UAE courier',
        durationOrSpec: 'Instant reply',
      },
    ],
  },
  {
    slug: 'lumera-dubai',
    category: 'clinic',
    brandName: 'Lumera Clinic Dubai',
    eyebrow: 'Aesthetic Clinic',
    city: 'Dubai',
    district: 'Business Bay · DXB',
    headline: 'Luminous Skin, Clinical Restraint.',
    subheadline:
      'Physician\u2011led facial aesthetics, laser rejuvenation, and bespoke skin protocols.',
    phone: '+971543115117',
    displayPhone: '+971 54 311 5117',
    whatsappDigits: '971543115117',
    prefilledInquiry:
      'Hello Lumera Clinic Dubai, I would like to schedule a private aesthetic consultation.',
    hours: 'Daily · 10:00–21:00 GST',
    highlights: ['DHA Licensed', 'Doctor-Led', 'Business Bay'],
    offerings: [
      {
        id: 'skin-rejuv',
        title: 'Laser & Skin Renewal',
        subtitle: 'Targeted tone, texture & collagen clarity protocols',
        durationOrSpec: '40 min · Doctor\u2011led',
      },
      {
        id: 'injectables',
        title: 'Subtle Harmonisation',
        subtitle: 'Precision biostimulators & natural contour balancing',
        durationOrSpec: '45 min consult',
      },
      {
        id: 'concierge',
        title: 'Private Care Desk',
        subtitle: 'Discreet WhatsApp scheduling & tailored pre\u2011visit plan',
        durationOrSpec: 'Priority slot',
      },
    ],
  },
  {
    slug: 'meraki-jaipur',
    category: 'interior',
    brandName: 'Meraki Design Studio',
    eyebrow: 'Interior Architecture',
    city: 'Jaipur',
    district: 'Vaishali Nagar · JAI',
    headline: 'Timeless Spaces, Grounded in Craft.',
    subheadline:
      'Turnkey luxury residences, bespoke stonework, and architectural interiors in Jaipur.',
    phone: '+918114435230',
    displayPhone: '+91 81144 35230',
    whatsappDigits: '918114435230',
    prefilledInquiry:
      'Hello Meraki Design Studio, I would like to book an interior architecture consultation.',
    rating: '5.0',
    reviewCount: 121,
    hours: 'Mon–Sat · 11:00–18:30 IST',
    highlights: ['Turnkey Design', 'Bespoke Stone', 'Jaipur Studio'],
    offerings: [
      {
        id: 'residential',
        title: 'Turnkey Residences',
        subtitle: 'End\u2011to\u2011end spatial planning, material curation & execution',
        durationOrSpec: '60 min studio',
      },
      {
        id: 'hospitality',
        title: 'Boutique & Hospitality',
        subtitle: 'Heritage\u2011inspired retail, villas & bespoke furniture',
        durationOrSpec: 'Concept review',
      },
      {
        id: 'walkthrough',
        title: 'Site & Brief Consultation',
        subtitle: 'Share floor plans on WhatsApp for scope & timeline',
        durationOrSpec: 'Same\u2011day reply',
      },
    ],
  },
];

export function getClientBySlug(slug: string): ClientPreviewConfig | undefined {
  return CLIENTS.find((c) => c.slug === slug);
}

export function buildWhatsAppUrl(
  client: ClientPreviewConfig,
  selectedOffering?: SignatureOffering,
): string {
  const digits = client.whatsappDigits.replace(/\D/g, '');
  const baseText = selectedOffering
    ? `${client.prefilledInquiry} (${selectedOffering.title})`
    : client.prefilledInquiry;
  return `https://wa.me/${digits}?text=${encodeURIComponent(baseText)}`;
}
