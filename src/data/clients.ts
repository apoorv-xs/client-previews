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
  {
    slug: 'sandeep-tejwani',
    category: 'interior',
    brandName: 'Sandeep Tejwani Interior Design',
    eyebrow: 'Interior Architecture',
    city: 'Jaipur',
    district: 'Bani Park · JAI',
    headline: 'Bespoke Interiors, Built Turnkey.',
    subheadline:
      'Tailored residential and commercial spaces with end\u2011to\u2011end turnkey execution in Bani Park.',
    phone: '+918769814359',
    displayPhone: '+91 87698 14359',
    whatsappDigits: '918769814359',
    prefilledInquiry:
      'Hello Sandeep Tejwani Interior Design, I would like to book an interior design consultation.',
    rating: '5.0',
    hours: 'Mon–Sat · 10:30–19:00 IST',
    highlights: ['Bespoke Interiors', 'Turnkey Execution', 'Bani Park'],
    offerings: [
      {
        id: 'turnkey',
        title: 'Turnkey Interiors',
        subtitle: 'Concept-to-handover residences, joinery & site supervision',
        durationOrSpec: '60 min studio',
      },
      {
        id: 'bespoke-styling',
        title: 'Bespoke Spatial Design',
        subtitle: 'Custom lighting, stone finishes & curated material palettes',
        durationOrSpec: 'Concept review',
      },
      {
        id: 'brief',
        title: 'Direct Project Desk',
        subtitle: 'Share floor plans on WhatsApp for scope & timeline',
        durationOrSpec: 'Same\u2011day reply',
      },
    ],
  },
  {
    slug: 'dr-jyoti-jaipur',
    category: 'clinic',
    brandName: 'Skin Aesthetics by Dr. Jyoti',
    eyebrow: 'Dermatology & Aesthetics',
    city: 'Jaipur',
    district: 'Jaipur · RAJ',
    headline: 'Clinical Skin Care, Led by Science.',
    subheadline:
      'Dermatologist\u2011led facial aesthetics, medical skincare, and personalised skin protocols in Jaipur.',
    phone: '+919610106040',
    displayPhone: '+91 96101 06040',
    whatsappDigits: '919610106040',
    prefilledInquiry:
      'Hello Skin Aesthetics by Dr. Jyoti, I would like to book a dermatology consultation.',
    rating: '4.9',
    reviewCount: 141,
    hours: 'Mon–Sat · 10:00–19:30 IST',
    highlights: ['Dermatologist-Led', 'Clinical Skincare', 'Jaipur'],
    offerings: [
      {
        id: 'clinical-derm',
        title: 'Clinical Skin Consult',
        subtitle: 'Dermatologist assessment & evidence\u2011based treatment plan',
        durationOrSpec: '30 min · Doctor\u2011led',
      },
      {
        id: 'laser-aesthetics',
        title: 'Laser & Renewal',
        subtitle: 'Targeted pigmentation, scar revision & texture protocols',
        durationOrSpec: 'Minimal downtime',
      },
      {
        id: 'desk',
        title: 'Priority Booking Desk',
        subtitle: 'Direct WhatsApp scheduling & pre\u2011visit skin brief',
        durationOrSpec: 'Priority slot',
      },
    ],
  },
  {
    slug: 'sakhi-jaipur',
    category: 'jewellery',
    brandName: 'Sakhi Jaipur',
    eyebrow: 'Bridal Couture & Jewellery',
    city: 'Jaipur',
    district: 'Jaipur · RAJ',
    headline: 'Bridal Couture, Fitted in Private.',
    subheadline:
      '900+ client reviews for handcrafted bridal ensembles, heirloom styling, and private fittings in Jaipur.',
    phone: '+917976102070',
    displayPhone: '+91 79761 02070',
    whatsappDigits: '917976102070',
    prefilledInquiry:
      'Hello Sakhi Jaipur, I would like to book a private bridal fitting.',
    hours: 'Daily · 11:00–20:00 IST',
    highlights: ['Bridal Couture', 'Private Fittings', 'Jaipur'],
    offerings: [
      {
        id: 'bridal-couture',
        title: 'Bridal Couture',
        subtitle: 'Hand\u2011embroidered lehengas, trousseau edits & custom colour',
        durationOrSpec: '45 min fitting',
      },
      {
        id: 'private-suite',
        title: 'Private Styling Suite',
        subtitle: 'One\u2011on\u2011one bridal consultation with tailored alterations',
        durationOrSpec: 'By appointment',
      },
      {
        id: 'concierge',
        title: 'WhatsApp Concierge',
        subtitle: 'Live lookbook videos, sizing & pan\u2011India dispatch',
        durationOrSpec: 'Instant reply',
      },
    ],
  },
  {
    slug: 'tatvam-vas',
    category: 'interior',
    brandName: 'Tatvam Vas',
    eyebrow: 'Boutique Hospitality',
    city: 'Jaipur',
    district: 'Jaipur · RAJ',
    headline: 'Quiet Luxury Stays in Jaipur.',
    subheadline:
      'Curated boutique suites, warm architectural calm, and direct WhatsApp reservations in Jaipur.',
    phone: '+918947832863',
    displayPhone: '+91 89478 32863',
    whatsappDigits: '918947832863',
    prefilledInquiry:
      'Hello Tatvam Vas, I would like to check room availability and book a stay in Jaipur.',
    rating: '4.6',
    reviewCount: 110,
    hours: 'Daily · 24/7 Reception IST',
    highlights: ['Boutique Stay', 'Direct WhatsApp Booking', 'Jaipur'],
    offerings: [
      {
        id: 'suites',
        title: 'Boutique Suites',
        subtitle: 'Thoughtfully designed rooms with serene courtyard calm',
        durationOrSpec: 'Direct rate',
      },
      {
        id: 'extended-stay',
        title: 'Private & Group Stays',
        subtitle: 'Tailored multi\u2011night itineraries & airport transfers',
        durationOrSpec: 'Flexible check\u2011in',
      },
      {
        id: 'booking-desk',
        title: 'Direct WhatsApp Desk',
        subtitle: 'Instant date availability, room photos & best direct rate',
        durationOrSpec: 'Instant reply',
      },
    ],
  },
  {
    slug: 'garvi-jaipur',
    category: 'interior',
    brandName: 'Garvi Interior',
    eyebrow: 'Interior Design',
    city: 'Jaipur',
    district: 'Jaipur · RAJ',
    headline: 'Refined Spaces, Designed to Last.',
    subheadline:
      'Custom residential and commercial interiors crafted for modern living in Jaipur.',
    phone: '+919461147043',
    displayPhone: '+91 94611 47043',
    whatsappDigits: '919461147043',
    prefilledInquiry:
      'Hello Garvi Interior, I would like to discuss an interior design project.',
    rating: '4.9',
    reviewCount: 55,
    hours: 'Mon–Sat · 10:30–19:00 IST',
    highlights: ['Residential & Commercial', 'Custom Design', 'Jaipur'],
    offerings: [
      {
        id: 'residential',
        title: 'Residential Interiors',
        subtitle: 'Custom layouts, modular woodwork & warm material palettes',
        durationOrSpec: '60 min consult',
      },
      {
        id: 'commercial',
        title: 'Commercial Spaces',
        subtitle: 'Boutique offices, retail showrooms & turnkey fit\u2011outs',
        durationOrSpec: 'Scope review',
      },
      {
        id: 'brief',
        title: 'WhatsApp Project Desk',
        subtitle: 'Send site photos or plans for timeline & estimate',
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
