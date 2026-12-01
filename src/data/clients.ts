export type ClientCategory = 'jewellery' | 'clinic';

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
  rating: string;
  reviewCount: number;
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
    district: 'Mayfair · W1',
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
    highlights: ['Doctor-Led', 'Natural Results', 'Mayfair W1'],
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
