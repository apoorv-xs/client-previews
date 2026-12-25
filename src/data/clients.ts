export type ClientCategory = 'jewellery' | 'clinic' | 'interior';

export interface SignatureOffering {
  id: string;
  title: string;
  subtitle: string;
  durationOrSpec: string;
  whatsappText?: string;
}

export interface ClientPreviewConfig {
  slug: string;
  category: ClientCategory;
  brandName: string;
  stickyLabel?: string;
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
  {
    slug: 'messy-door-jaipur',
    category: 'interior',
    brandName: 'The Messy Door Cafe',
    eyebrow: 'Specialty Cafe & Dining',
    city: 'Jaipur',
    district: 'Jaipur · 2 Outlets',
    headline: 'Artisanal Brews, Warm Table Energy.',
    subheadline:
      'Specialty coffee, all\u2011day kitchen favourites, and direct table or event bookings across 2 Jaipur outlets.',
    phone: '+919351057718',
    displayPhone: '+91 93510 57718',
    whatsappDigits: '919351057718',
    prefilledInquiry:
      'Hello The Messy Door Cafe, I would like to book a table or inquire about an event.',
    rating: '4.8',
    reviewCount: 3148,
    hours: 'Daily · 09:00–23:00 IST',
    highlights: ['Specialty Cafe', 'Direct Table Booking', 'Events & Menu'],
    offerings: [
      {
        id: 'table-booking',
        title: 'Direct Table Booking',
        subtitle: 'Reserve indoor or courtyard seating across both Jaipur outlets',
        durationOrSpec: 'Instant confirm',
      },
      {
        id: 'events',
        title: 'Private Events & Gatherings',
        subtitle: 'Curated group menus, coffee bars & acoustic evening bookings',
        durationOrSpec: 'Custom menu',
      },
      {
        id: 'menu-desk',
        title: 'WhatsApp Menu & Pre-Order',
        subtitle: 'Request seasonal specials, cakes & takeaway orders directly',
        durationOrSpec: 'Same\u2011day reply',
      },
    ],
  },
  {
    slug: 'oree-jaipur',
    category: 'interior',
    brandName: 'Oree Coffee & Kitchen',
    eyebrow: 'Upscale Cafe & Kitchen',
    city: 'Jaipur',
    district: 'C-Scheme · JAI',
    headline: 'Elevated Coffee, Effortless Dining.',
    subheadline:
      'Small\u2011batch pours, plates from the C\u2011Scheme kitchen, and seamless WhatsApp table reservations.',
    phone: '+919041275857',
    displayPhone: '+91 90412 75857',
    whatsappDigits: '919041275857',
    prefilledInquiry:
      'Hello Oree Coffee & Kitchen, I would like to reserve a table in C-Scheme.',
    rating: '4.5',
    reviewCount: 165,
    hours: 'Daily · 09:00–22:30 IST',
    highlights: ['Upscale Cafe', 'C-Scheme', 'Direct Reservations'],
    offerings: [
      {
        id: 'reservations',
        title: 'Direct Reservations',
        subtitle: 'Priority C\u2011Scheme seating for brunch, coffee & dinner',
        durationOrSpec: 'Instant confirm',
      },
      {
        id: 'coffee-kitchen',
        title: 'Specialty Bar & Kitchen',
        subtitle: 'Single\u2011origin espresso, sourdough plates & dessert pairings',
        durationOrSpec: 'All\u2011day menu',
      },
      {
        id: 'group-table',
        title: 'Group & Private Tables',
        subtitle: 'Share party size and timing on WhatsApp for quick setup',
        durationOrSpec: 'Priority reply',
      },
    ],
  },
  {
    slug: 'harsh-jewellers-jaipur',
    category: 'jewellery',
    brandName: 'Harsh Jewellers · 925 Silver',
    eyebrow: '925 Sterling Silver',
    city: 'Jaipur',
    district: 'Jaipur · Global Delivery',
    headline: 'Pure 925 Silver, Shipped Worldwide.',
    subheadline:
      'Handcrafted sterling silver jewellery, Jaipur artistry, and live WhatsApp catalog assistance.',
    phone: '+919057977113',
    displayPhone: '+91 90579 77113',
    whatsappDigits: '919057977113',
    prefilledInquiry:
      'Hello Harsh Jewellers, I would like to browse your 925 Silver WhatsApp catalog.',
    rating: '4.6',
    reviewCount: 70,
    hours: 'Daily · 10:30–20:30 IST',
    highlights: ['925 Sterling Silver', 'Global Delivery', 'WhatsApp Catalog'],
    offerings: [
      {
        id: 'silver-catalog',
        title: '925 Silver Collections',
        subtitle: 'Hallmarked sterling rings, chains, cuffs & gemstone pieces',
        durationOrSpec: 'Live catalog',
      },
      {
        id: 'global-shipping',
        title: 'Global Insured Delivery',
        subtitle: 'Tracked domestic & international dispatch from Jaipur',
        durationOrSpec: 'Worldwide',
      },
      {
        id: 'concierge',
        title: 'WhatsApp Video Preview',
        subtitle: 'Request close\u2011up piece videos, sizing & custom orders',
        durationOrSpec: 'Instant reply',
      },
    ],
  },
  {
    slug: 'brkesiya-jaipur',
    category: 'jewellery',
    brandName: 'Brkesiya Ethnics',
    eyebrow: 'Bridal Couture',
    city: 'Jaipur',
    district: 'Jaipur · RAJ',
    headline: 'Heritage Couture, Fitted in Private.',
    subheadline:
      'Handcrafted bridal ensembles, custom ethnic silhouettes, and private atelier appointments in Jaipur.',
    phone: '+919587228222',
    displayPhone: '+91 95872 28222',
    whatsappDigits: '919587228222',
    prefilledInquiry:
      'Hello Brkesiya Ethnics, I would like to book a private bridal appointment.',
    rating: '4.4',
    reviewCount: 224,
    hours: 'Daily · 11:00–20:00 IST',
    highlights: ['Bridal Couture', 'Private Appointments', 'Jaipur'],
    offerings: [
      {
        id: 'bridal-edit',
        title: 'Bridal Couture',
        subtitle: 'Bespoke lehengas, zardozi craft & custom colour palettes',
        durationOrSpec: '45 min suite',
      },
      {
        id: 'trousseau',
        title: 'Private Appointments',
        subtitle: 'One\u2011on\u2011one styling & tailored fittings for wedding guests',
        durationOrSpec: 'By appointment',
      },
      {
        id: 'concierge',
        title: 'WhatsApp Styling Desk',
        subtitle: 'Live lookbook previews, measurements & worldwide dispatch',
        durationOrSpec: 'Instant reply',
      },
    ],
  },
  {
    slug: 'brewvana-jaipur',
    category: 'interior',
    brandName: 'Brewvana Coffee House',
    eyebrow: 'Specialty Coffee House',
    city: 'Jaipur',
    district: 'Jaipur · RAJ',
    headline: 'Crafted Roasts, Open Around the Clock.',
    subheadline:
      'Specialty espresso, 24/7 kitchen menu, and instant WhatsApp table or event bookings in Jaipur.',
    phone: '+918690247365',
    displayPhone: '+91 86902 47365',
    whatsappDigits: '918690247365',
    prefilledInquiry:
      'Hello Brewvana Coffee House, I would like to book a table or inquire about events.',
    rating: '4.5',
    reviewCount: 457,
    hours: 'Daily · Open 24/7 IST',
    highlights: ['Specialty Coffee', '24/7 Menu', 'Table & Events'],
    offerings: [
      {
        id: 'table-reserve',
        title: 'Table Reservations',
        subtitle: 'Book late\u2011night, work\u2011friendly or group tables anytime',
        durationOrSpec: '24/7 seating',
      },
      {
        id: 'all-night-menu',
        title: 'Specialty Coffee & 24/7 Menu',
        subtitle: 'Pour\u2011overs, cold brews & freshly prepared kitchen plates',
        durationOrSpec: 'Always open',
      },
      {
        id: 'events-desk',
        title: 'Events & Private Gatherings',
        subtitle: 'Reserve space for meetups, birthdays & acoustic nights',
        durationOrSpec: 'Same\u2011day reply',
      },
    ],
  },
  {
    slug: 'vansh-dubai',
    category: 'jewellery',
    brandName: 'Vansh Jewellery',
    eyebrow: 'Fine Jewellery',
    city: 'Dubai',
    district: 'Gold Souk · DXB',
    headline: 'Timeless Gold & Diamonds, Fitted Privately.',
    subheadline:
      'Signature 22k & 18k fine jewellery, diamond suites, and pre\u2011visit Gold Souk appointments.',
    phone: '+971507782293',
    displayPhone: '+971 50 778 2293',
    whatsappDigits: '971507782293',
    prefilledInquiry:
      'Hello Vansh Jewellery, I would like to book a pre-visit appointment at your Gold Souk showroom.',
    rating: '5.0',
    reviewCount: 487,
    hours: 'Daily · 10:00–22:00 GST',
    highlights: ['Fine Jewellery', 'Gold Souk', 'Pre-Visit Booking'],
    offerings: [
      {
        id: 'pre-visit',
        title: 'Pre-Visit Showroom Booking',
        subtitle: 'Reserve a private Gold Souk viewing with curated pieces ready',
        durationOrSpec: '30 min suite',
      },
      {
        id: 'bridal-gold',
        title: '22k Gold & Diamond Suites',
        subtitle: 'Bridal sets, certified solitaires & bespoke heirloom pieces',
        durationOrSpec: 'Same\u2011day sizing',
      },
      {
        id: 'concierge',
        title: 'WhatsApp Video Desk',
        subtitle: 'Live piece videos, weight quotes & insured UAE delivery',
        durationOrSpec: 'Instant reply',
      },
    ],
  },
  {
    slug: 'casakraft-dubai',
    category: 'interior',
    brandName: 'Casa Kraft Interiors',
    eyebrow: 'Luxury Villa Fit-Outs',
    city: 'Dubai',
    district: 'Dubai · UAE',
    headline: 'Approved Craft, Built for Dubai Villas.',
    subheadline:
      'DCD & DM approved luxury villa fit\u2011outs, bespoke joinery, and turnkey execution in Dubai.',
    phone: '+971586023677',
    displayPhone: '+971 58 602 3677',
    whatsappDigits: '971586023677',
    prefilledInquiry:
      'Hello Casa Kraft Interiors, I would like to book a consultation for a villa fit-out in Dubai.',
    rating: '4.9',
    reviewCount: 22,
    hours: 'Mon–Sat · 09:00–18:30 GST',
    highlights: ['DCD & DM Approved', 'Luxury Villa Fit-Outs', 'Dubai'],
    offerings: [
      {
        id: 'villa-fitout',
        title: 'Luxury Villa Fit-Outs',
        subtitle: 'Full structural, MEP, marble & custom joinery execution',
        durationOrSpec: 'DCD & DM approved',
      },
      {
        id: 'turnkey-design',
        title: 'Turnkey Interior Design',
        subtitle: '3D concepting, authority approvals & handover management',
        durationOrSpec: '60 min studio',
      },
      {
        id: 'site-brief',
        title: 'WhatsApp Site Brief',
        subtitle: 'Share villa floor plans for scope, timeline & estimate',
        durationOrSpec: 'Same\u2011day reply',
      },
    ],
  },
  {
    slug: 'ida-dubai',
    category: 'interior',
    brandName: 'IDA Interior Design Associates',
    eyebrow: 'Interior Architecture',
    city: 'Dubai',
    district: 'Dubai · BLR',
    headline: 'Cross-Border Design, Executed Turnkey.',
    subheadline:
      'Bespoke residential & commercial interiors across Dubai and Bengaluru, backed by 2.1K+ studio followers.',
    phone: '+916366209335',
    displayPhone: '+91 63662 09335',
    whatsappDigits: '916366209335',
    prefilledInquiry:
      'Hello IDA Interior Design Associates, I would like to discuss a turnkey interior project.',
    rating: '5.0',
    hours: 'Mon–Sat · 10:00–19:00 GST/IST',
    highlights: ['Dubai & India Studio', 'Bespoke Interiors', 'Turnkey'],
    offerings: [
      {
        id: 'bespoke-residences',
        title: 'Bespoke Residences',
        subtitle: 'Spatial architecture, material curation & custom furniture',
        durationOrSpec: '60 min consult',
      },
      {
        id: 'turnkey-delivery',
        title: 'Dubai & India Turnkey',
        subtitle: 'Unified design leadership with on\u2011site execution teams',
        durationOrSpec: 'End\u2011to\u2011end',
      },
      {
        id: 'project-desk',
        title: 'WhatsApp Project Desk',
        subtitle: 'Send site plans or reference briefs for scope & timeline',
        durationOrSpec: 'Same\u2011day reply',
      },
    ],
  },
  {
    slug: 'seryaana-dubai',
    category: 'interior',
    brandName: 'Seryaana Interior Designing',
    eyebrow: 'Luxury Interiors',
    city: 'Dubai',
    district: 'Dubai · UAE',
    headline: 'Tailored Luxury, Crafted for Living.',
    subheadline:
      'Bespoke villa interiors, architectural fit\u2011outs, and refined material execution in Dubai.',
    phone: '+971527204548',
    displayPhone: '+971 52 720 4548',
    whatsappDigits: '971527204548',
    prefilledInquiry:
      'Hello Seryaana Interior Designing, I would like to book an interior consultation in Dubai.',
    rating: '5.0',
    hours: 'Mon–Sat · 09:30–18:30 GST',
    highlights: ['Luxury Interiors', 'Villa & Fit-Out', 'Dubai'],
    offerings: [
      {
        id: 'villa-interiors',
        title: 'Villa & Residence Interiors',
        subtitle: 'Bespoke living spaces, lighting design & stone detailing',
        durationOrSpec: '60 min studio',
      },
      {
        id: 'fitout',
        title: 'Turnkey Fit-Out Execution',
        subtitle: 'End\u2011to\u2011end contracting, custom millwork & site delivery',
        durationOrSpec: 'Concept review',
      },
      {
        id: 'concierge',
        title: 'Direct WhatsApp Brief',
        subtitle: 'Share floor plans on WhatsApp for scope & consultation',
        durationOrSpec: 'Same\u2011day reply',
      },
    ],
  },
  {
    slug: 'manoj-shah-jaipur',
    category: 'clinic',
    brandName: 'Dr. Manoj Shah Dental Care',
    eyebrow: 'Cosmetic Dentistry',
    city: 'Jaipur',
    district: 'Malviya Nagar · JAI',
    headline: 'Precision Smiles, Gentle Clinical Care.',
    subheadline:
      'Cosmetic smile design, painless implants, and family dentistry in Malviya Nagar.',
    phone: '+917014915508',
    displayPhone: '+91 70149 15508',
    whatsappDigits: '917014915508',
    prefilledInquiry:
      'Hello Dr. Manoj Shah Dental Care, I would like to book a dental consultation.',
    rating: '5.0',
    reviewCount: 293,
    hours: 'Mon–Sat · 10:00–20:00 IST',
    highlights: ['Cosmetic Dentistry', 'Malviya Nagar', '1-Tap WhatsApp Consult'],
    offerings: [
      {
        id: 'smile-design',
        title: 'Cosmetic Smile Design',
        subtitle: 'Porcelain veneers, whitening & natural aesthetic bonding',
        durationOrSpec: '45 min consult',
        whatsappText: 'Hello Dr. Manoj Shah Dental Care, I would like to book a cosmetic smile design consultation.',
      },
      {
        id: 'implants',
        title: 'Implants & Crowns',
        subtitle: 'Digital scan planning with ceramic restorations',
        durationOrSpec: '3D diagnostics',
        whatsappText: 'Hello Dr. Manoj Shah Dental Care, I would like to inquire about dental implants and ceramic crowns.',
      },
      {
        id: 'rct',
        title: 'Painless Root Canal',
        subtitle: 'Single-sitting endodontics with rotary precision',
        durationOrSpec: 'Same-day slot',
        whatsappText: 'Hello Dr. Manoj Shah Dental Care, I would like to book a painless root canal consultation.',
      },
    ],
  },
  {
    slug: 'jps-jewellers-jaipur',
    category: 'jewellery',
    brandName: 'JPS Jewellers',
    eyebrow: 'Fine Jewellery',
    city: 'Jaipur',
    district: 'Vaishali Nagar · JAI',
    headline: 'Hallmarked Gold, Crafted for Generations.',
    subheadline:
      'BIS 22k gold, certified solitaire pieces, and bespoke bridal sets in Vaishali Nagar.',
    phone: '+918619183650',
    displayPhone: '+91 86191 83650',
    whatsappDigits: '918619183650',
    prefilledInquiry:
      'Hello JPS Jewellers, I would like to book a private jewellery viewing in Vaishali Nagar.',
    rating: '5.0',
    reviewCount: 188,
    hours: 'Daily · 11:00–20:30 IST',
    highlights: ['Gold & Diamond', 'Vaishali Nagar', 'Private Viewing'],
    offerings: [
      {
        id: 'bridal-gold',
        title: 'Bridal & 22k Gold',
        subtitle: 'Heritage jadau, kundan & contemporary wedding sets',
        durationOrSpec: 'Private viewing',
        whatsappText: 'Hello JPS Jewellers, I would like to book a private viewing for bridal and 22k gold sets.',
      },
      {
        id: 'diamond-studio',
        title: 'Certified Diamonds',
        subtitle: 'IGI-certified rings, bracelets & daily fine pieces',
        durationOrSpec: 'Custom sizing',
        whatsappText: 'Hello JPS Jewellers, I would like to explore your IGI-certified diamond collection.',
      },
      {
        id: 'old-gold',
        title: 'Old Gold Exchange',
        subtitle: 'Transparent 100% purity testing & instant hallmark upgrade',
        durationOrSpec: 'In-store assay',
        whatsappText: 'Hello JPS Jewellers, I would like to inquire about old gold exchange and purity testing.',
      },
    ],
  },
  {
    slug: 'velvet-stay-jaipur',
    category: 'interior',
    brandName: 'Hotel The Velvet Stay',
    eyebrow: 'Boutique Hospitality',
    city: 'Jaipur',
    district: 'Jagatpura · JAI',
    headline: 'Quiet Luxury, Booked Direct.',
    subheadline:
      'Curated boutique suites, calm interiors, and direct WhatsApp reservations in Jagatpura.',
    phone: '+918905471209',
    displayPhone: '+91 89054 71209',
    whatsappDigits: '918905471209',
    prefilledInquiry:
      'Hello Hotel The Velvet Stay, I would like to check direct room availability and rates.',
    rating: '4.9',
    reviewCount: 501,
    hours: '24 Hours · Check-in 12:00 IST',
    highlights: ['Boutique Stay', 'Direct Booking', 'Zero OTA Cut'],
    offerings: [
      {
        id: 'deluxe-suites',
        title: 'Boutique Suites',
        subtitle: 'Spacious rooms with curated lighting & work desks',
        durationOrSpec: 'Direct rate',
        whatsappText: 'Hello Hotel The Velvet Stay, I would like to check direct rates for a boutique suite.',
      },
      {
        id: 'group-stays',
        title: 'Wedding & Group Blocks',
        subtitle: 'Custom multi-room packages with zero portal fees',
        durationOrSpec: 'Instant quote',
        whatsappText: 'Hello Hotel The Velvet Stay, I am looking for multi-room wedding or group stay rates.',
      },
      {
        id: 'long-stay',
        title: 'Executive Extended Stays',
        subtitle: 'Weekly corporate rates with early check-in & breakfast',
        durationOrSpec: 'Flexible check-in',
        whatsappText: 'Hello Hotel The Velvet Stay, I would like to inquire about extended stay packages in Jagatpura.',
      },
    ],
  },
  {
    slug: 'dentique-jaipur',
    category: 'clinic',
    brandName: 'DENTIQUE Dental Clinic',
    eyebrow: 'Aesthetic Dentistry',
    city: 'Jaipur',
    district: 'Vaishali Nagar · JAI',
    headline: 'Modern Dentistry, Built Around Comfort.',
    subheadline:
      'Clear aligners, cosmetic whitening, and microscope-assisted care on Amrapali Marg.',
    phone: '+916375830610',
    displayPhone: '+91 63758 30610',
    whatsappDigits: '916375830610',
    prefilledInquiry:
      'Hello DENTIQUE Dental Clinic, I would like to book an appointment on Amrapali Marg.',
    rating: '4.9',
    reviewCount: 171,
    hours: 'Mon–Sat · 10:00–20:00 IST',
    highlights: ['Cosmetic Dental', 'Amrapali Marg', 'WhatsApp Booking'],
    offerings: [
      {
        id: 'aligners',
        title: 'Clear Aligners',
        subtitle: 'Digital smile preview & discreet orthodontic plans',
        durationOrSpec: '30 min scan',
        whatsappText: 'Hello DENTIQUE Dental Clinic, I would like to book a digital scan for clear aligners.',
      },
      {
        id: 'whitening',
        title: 'Laser Whitening',
        subtitle: 'Single-visit enamel-safe brightening & polishing',
        durationOrSpec: '45 min visit',
        whatsappText: 'Hello DENTIQUE Dental Clinic, I would like to book a laser teeth whitening session.',
      },
      {
        id: 'rct',
        title: 'Painless Root Canal',
        subtitle: 'Microscope-assisted single-visit endodontic care',
        durationOrSpec: 'Same-day slot',
        whatsappText: 'Hello DENTIQUE Dental Clinic, I need an appointment for painless root canal treatment.',
      },
    ],
  },
  {
    slug: 'sm-dental-jaipur',
    category: 'clinic',
    brandName: 'Sm Dental Studio',
    eyebrow: 'Dental Clinic',
    city: 'Jaipur',
    district: 'Vaishali Nagar · JAI',
    headline: 'Precision Dental Care in Chitrakoot.',
    subheadline:
      'Dental implants, painless root canals, and cosmetic smile design in Vaishali Nagar.',
    phone: '+919251120477',
    displayPhone: '+91 92511 20477',
    whatsappDigits: '919251120477',
    prefilledInquiry:
      'Hello Sm Dental Studio, I would like to book a dental consultation.',
    rating: '5.0',
    reviewCount: 45,
    hours: 'Mon–Sat · 09:00–21:00 IST',
    highlights: ['Dental Implants', 'Chitrakoot', 'Painless RCT'],
    offerings: [
      {
        id: 'implants-crowns',
        title: 'Implants & Crowns',
        subtitle: 'Permanent tooth replacement with zirconia & ceramic crowns',
        durationOrSpec: '45 min consult',
        whatsappText: 'Hello Sm Dental Studio, I would like to book a consultation for dental implants and crowns.',
      },
      {
        id: 'painless-rct',
        title: 'Painless Root Canal',
        subtitle: 'Gentle single-sitting endodontic care with digital X-rays',
        durationOrSpec: 'Same-day slot',
        whatsappText: 'Hello Sm Dental Studio, I would like to schedule a painless root canal appointment.',
      },
      {
        id: 'smile-design',
        title: 'Cosmetic Smile Design',
        subtitle: 'Veneers, composite bonding & enamel-safe whitening',
        durationOrSpec: '30 min visit',
        whatsappText: 'Hello Sm Dental Studio, I would like to inquire about cosmetic smile design and veneers.',
      },
    ],
  },
  {
    slug: 'studio-arid-jaipur',
    category: 'interior',
    brandName: 'Studio ARID',
    eyebrow: 'Architecture & Interiors',
    city: 'Jaipur',
    district: 'Vaishali Nagar · JAI',
    headline: 'Architectural Clarity, Built Turnkey.',
    subheadline:
      'Modern residences, commercial spaces, and spatial planning in Vaishali Nagar.',
    phone: '+919784491190',
    displayPhone: '+91 97844 91190',
    whatsappDigits: '919784491190',
    prefilledInquiry:
      'Hello Studio ARID, I would like to discuss an architecture or interior project.',
    rating: '4.8',
    reviewCount: 54,
    hours: 'Mon–Sat · 10:30–19:00 IST',
    highlights: ['Architecture & Interiors', 'Vaishali Nagar', 'Turnkey Studio'],
    offerings: [
      {
        id: 'architecture',
        title: 'Architectural Design',
        subtitle: 'Site planning, elevation concepts & structural coordination',
        durationOrSpec: '60 min studio',
        whatsappText: 'Hello Studio ARID, I would like to discuss architectural planning for a new project.',
      },
      {
        id: 'interiors',
        title: 'Turnkey Interiors',
        subtitle: 'Material curation, custom joinery & site supervision',
        durationOrSpec: 'Concept review',
        whatsappText: 'Hello Studio ARID, I am looking for turnkey interior execution in Jaipur.',
      },
      {
        id: 'site-visit',
        title: 'Site Visit & Estimate',
        subtitle: 'Walkthrough assessment with scope & timeline breakdown',
        durationOrSpec: 'On-site brief',
        whatsappText: 'Hello Studio ARID, I would like to schedule a site visit and project estimate.',
      },
    ],
  },
  {
    slug: 'kshitij-design-jaipur',
    category: 'interior',
    brandName: 'Kshitij Design Studio',
    eyebrow: 'Luxury Interiors',
    city: 'Jaipur',
    district: 'Marudhar Nagar · Vaishali Nagar',
    headline: 'Bespoke Spaces, Crafted with Restraint.',
    subheadline:
      'Luxury residential interiors and tailored commercial environments in Marudhar Nagar.',
    phone: '+917000943817',
    displayPhone: '+91 70009 43817',
    whatsappDigits: '917000943817',
    prefilledInquiry:
      'Hello Kshitij Design Studio, I would like to book an interior design consultation.',
    rating: '4.9',
    reviewCount: 38,
    hours: 'Mon–Sat · 10:30–19:00 IST',
    highlights: ['Luxury Interiors', 'Marudhar Nagar', 'Bespoke Spaces'],
    offerings: [
      {
        id: 'residences',
        title: 'Luxury Residences',
        subtitle: 'End\u2011to\u2011end interior architecture & bespoke furnishings',
        durationOrSpec: '60 min consult',
        whatsappText: 'Hello Kshitij Design Studio, I would like to consult on luxury residential interiors.',
      },
      {
        id: 'commercial',
        title: 'Boutique & Studio Spaces',
        subtitle: 'Brand-aligned retail, cafes & executive offices',
        durationOrSpec: 'Concept deck',
        whatsappText: 'Hello Kshitij Design Studio, I need interior design for a commercial or studio space.',
      },
      {
        id: 'site-visit',
        title: 'Site Visit & Estimate',
        subtitle: 'Walkthrough & turnkey budget estimate for your property',
        durationOrSpec: 'On-site brief',
        whatsappText: 'Hello Kshitij Design Studio, I would like to book a site visit and turnkey estimate.',
      },
    ],
  },
  {
    slug: 'bombay-boutique-jaipur',
    category: 'jewellery',
    brandName: 'Bombay Boutique',
    eyebrow: 'Bridal Couture',
    city: 'Jaipur',
    district: 'Vaishali Nagar · JAI',
    headline: 'Heirloom Bridal Couture, Fitted to You.',
    subheadline:
      'Hand-embroidered lehengas, custom trousseau styling, and private fittings at Nursery Circle.',
    phone: '+919351473645',
    displayPhone: '+91 93514 73645',
    whatsappDigits: '919351473645',
    prefilledInquiry:
      'Hello Bombay Boutique, I would like to book a private bridal fitting at Nursery Circle.',
    rating: '4.9',
    reviewCount: 44,
    hours: 'Daily · 11:00–20:00 IST',
    highlights: ['Bridal Couture', 'Nursery Circle', 'Private Fittings'],
    offerings: [
      {
        id: 'bridal-lehenga',
        title: 'Bridal Lehengas',
        subtitle: 'Zardozi & hand-worked silhouettes tailored to your date',
        durationOrSpec: '60 min fitting',
        whatsappText: 'Hello Bombay Boutique, I would like to book a private bridal lehenga fitting at Nursery Circle.',
      },
      {
        id: 'trousseau',
        title: 'Trousseau Styling',
        subtitle: 'Curated sangeet, mehendi & reception ensembles',
        durationOrSpec: 'Private suite',
        whatsappText: 'Hello Bombay Boutique, I am looking for curated trousseau styling for upcoming wedding functions.',
      },
      {
        id: 'custom-sizing',
        title: 'Bespoke Measurements',
        subtitle: 'Made-to-measure tailoring & custom color dyeing',
        durationOrSpec: 'Master tailor',
        whatsappText: 'Hello Bombay Boutique, I would like to inquire about custom measurements and delivery timelines.',
      },
    ],
  },
  {
    slug: 'atariyaa-jaipur',
    category: 'interior',
    brandName: 'Atariyaa Cafe',
    eyebrow: 'Specialty Cafe',
    city: 'Jaipur',
    district: 'Malviya Nagar · JAI',
    headline: 'Warm Brews, Evenings Built to Linger.',
    subheadline:
      'Specialty coffee, curated plates, and private rooftop gatherings in Malviya Nagar.',
    phone: '+917568475684',
    displayPhone: '+91 75684 75684',
    whatsappDigits: '917568475684',
    prefilledInquiry:
      'Hello Atariyaa Cafe, I would like to reserve a table or inquire about a private event.',
    rating: '4.5',
    reviewCount: 1169,
    hours: 'Daily · 11:00–23:00 IST',
    highlights: ['Specialty Cafe', 'Malviya Nagar', 'Table & Events'],
    offerings: [
      {
        id: 'table-booking',
        title: 'Table Reservations',
        subtitle: 'Evening terrace seating & weekend brunch tables',
        durationOrSpec: 'Instant confirm',
        whatsappText: 'Hello Atariyaa Cafe, I would like to reserve a table in Malviya Nagar.',
      },
      {
        id: 'private-events',
        title: 'Private Gatherings',
        subtitle: 'Custom group menus for birthdays & acoustic nights',
        durationOrSpec: 'Custom menu',
        whatsappText: 'Hello Atariyaa Cafe, I would like to inquire about booking a private gathering or rooftop event.',
      },
      {
        id: 'specialty-menu',
        title: 'Artisan Coffee & Plates',
        subtitle: 'Signature brews, wood-fired bites & group platters',
        durationOrSpec: 'Freshly brewed',
        whatsappText: 'Hello Atariyaa Cafe, could you share your specialty menu and group platter options?',
      },
    ],
  },
  {
    slug: 'cornerstone-jaipur',
    category: 'interior',
    brandName: 'Cafe CornerStone',
    eyebrow: 'Upscale Cafe',
    city: 'Jaipur',
    district: 'C-Scheme · JAI',
    headline: 'Craft Coffee & Plates in C-Scheme.',
    subheadline:
      'All-day dining, artisanal roasts, and direct table reservations in the heart of C-Scheme.',
    phone: '+917678373659',
    displayPhone: '+91 76783 73659',
    whatsappDigits: '917678373659',
    prefilledInquiry:
      'Hello Cafe CornerStone, I would like to reserve a table in C-Scheme.',
    rating: '4.5',
    reviewCount: 275,
    hours: 'Daily · 10:00–23:00 IST',
    highlights: ['Upscale Cafe', 'C-Scheme', 'Direct Reservations'],
    offerings: [
      {
        id: 'dining',
        title: 'All-Day Dining',
        subtitle: 'Small plates, wood-fired mains & signature desserts',
        durationOrSpec: 'Direct table',
        whatsappText: 'Hello Cafe CornerStone, I would like to reserve a table for dining in C-Scheme.',
      },
      {
        id: 'coffee-bar',
        title: 'Specialty Coffee Bar',
        subtitle: 'Single-origin pour-overs & house cold brews',
        durationOrSpec: 'Fresh roast',
        whatsappText: 'Hello Cafe CornerStone, I would like to check today\'s specialty coffee & brunch menu.',
      },
      {
        id: 'custom-cakes',
        title: 'Custom Designer Cakes',
        subtitle: 'Bespoke celebration cakes crafted to order in C-Scheme',
        durationOrSpec: 'Made to order',
        whatsappText: 'Hello Cafe CornerStone, I would like to order a custom designer cake.',
      },
    ],
  },
  {
    slug: 'prodent-kowdiar-3d-smile',
    category: 'clinic',
    brandName: 'Prodent Advanced Dental Care',
    stickyLabel: 'Prodent Dental',
    eyebrow: 'Luxury Dental Studio',
    city: 'Thiruvananthapuram',
    district: 'Kowdiar',
    headline: 'Precision Smile Design, Zero Guesswork.',
    subheadline:
      'Digital smile architecture, clear aligners, and 1-tap appointment booking in Kowdiar.',
    phone: '+918078210173',
    displayPhone: '+91 80782 10173',
    whatsappDigits: '918078210173',
    prefilledInquiry:
      'Hello Prodent Advanced Dental Care, I would like to book a smile design consultation in Kowdiar.',
    hours: 'Mon–Sat · 09:30–19:30 IST',
    highlights: ['Kowdiar Hub', 'Clear Aligners', '1-Tap Booking'],
    offerings: [
      {
        id: 'smile-design',
        title: 'Digital Smile Design',
        subtitle: '3D facial-harmony mapping, veneers, and minimally invasive restorations',
        durationOrSpec: '45 min consult',
        whatsappText: 'Hello Prodent Kowdiar, I would like to book a Digital Smile Design consultation.',
      },
      {
        id: 'aligners',
        title: 'Clear Aligners',
        subtitle: 'Custom transparent orthodontics with digital progress previews',
        durationOrSpec: '3D scan',
        whatsappText: 'Hello Prodent Kowdiar, I would like to schedule a Clear Aligner 3D scan.',
      },
      {
        id: 'implants',
        title: 'Guided Implants',
        subtitle: 'Single-visit CBCT planning and biocompatible titanium implants',
        durationOrSpec: 'Specialist care',
        whatsappText: 'Hello Prodent Kowdiar, I would like to inquire about Guided Dental Implants.',
      },
    ],
  },
  {
    slug: 'srijit-srinivas-spatial-arch',
    category: 'interior',
    brandName: 'Srijit Srinivas Architects',
    stickyLabel: 'Srijit Srinivas',
    eyebrow: 'Architecture Studio',
    city: 'Thiruvananthapuram',
    district: 'Kowdiar',
    headline: 'Tropical Modernism, Built for Monsoon Light.',
    subheadline:
      'Spatial massing studies, courtyard residences, and turnkey architectural direction from Kowdiar.',
    phone: '+919447092404',
    displayPhone: '+91 94470 92404',
    whatsappDigits: '919447092404',
    prefilledInquiry:
      'Hello Srijit Srinivas Architects, I would like to discuss a residential or commercial architecture brief.',
    hours: 'Mon–Sat · 10:00–18:30 IST',
    highlights: ['Kowdiar Studio', 'Spatial Massing', 'Turnkey Design'],
    offerings: [
      {
        id: 'residences',
        title: 'Bespoke Residences',
        subtitle: 'Climate-responsive courtyards, natural stone, and passive ventilation',
        durationOrSpec: 'Full scope',
        whatsappText: 'Hello Srijit Srinivas Architects, I would like to discuss a bespoke residence project.',
      },
      {
        id: 'spatial-walkthrough',
        title: '3D Spatial Concept',
        subtitle: 'Interactive sun-path massing and material boards before groundwork',
        durationOrSpec: 'Concept phase',
        whatsappText: 'Hello Srijit Srinivas Architects, I would like to review a 3D spatial concept brief.',
      },
      {
        id: 'commercial',
        title: 'Boutique Commercial',
        subtitle: 'Editorial retail, hospitality, and studio environments across Kerala',
        durationOrSpec: 'Studio consult',
        whatsappText: 'Hello Srijit Srinivas Architects, I would like to schedule a commercial design call.',
      },
    ],
  },
  {
    slug: 'bcanti-varkala-3d-resort',
    category: 'interior',
    brandName: "B'Canti Boutique Beach Resort",
    stickyLabel: "B'Canti Varkala",
    eyebrow: 'Coastal & Ayurveda Retreat',
    city: 'Thiruvananthapuram',
    district: 'Varkala Cliff',
    headline: 'Cliffside Calm Meets Authentic Ayurveda.',
    subheadline:
      'Ocean-facing suites, curated Panchakarma stays, and instant direct-rate reservations.',
    phone: '+919846445000',
    displayPhone: '+91 98464 45000',
    whatsappDigits: '919846445000',
    prefilledInquiry:
      "Hello B'Canti Resort Varkala, I would like to check direct room availability and Ayurveda packages.",
    hours: '24/7 Concierge · Varkala',
    highlights: ['Varkala Coast', 'Ayurveda Ashram', 'Direct Booking'],
    offerings: [
      {
        id: 'sea-suites',
        title: 'Boutique Sea Suites',
        subtitle: 'Private balconies steps from the Arabian Sea with direct-stay perks',
        durationOrSpec: 'Best direct rate',
        whatsappText: "Hello B'Canti Varkala, I would like to book a Boutique Sea Suite directly.",
      },
      {
        id: 'ayurveda',
        title: 'Ayurveda Ashram',
        subtitle: 'Doctor-supervised rejuvenation, Shirodhara, and restorative diets',
        durationOrSpec: '7–14 day retreats',
        whatsappText: "Hello B'Canti Varkala, I would like details on your Ayurveda Ashram retreat packages.",
      },
      {
        id: 'concierge',
        title: 'Airport & Cliff Concierge',
        subtitle: 'Private TRV transfers, sunset dining, and bespoke itinerary planning',
        durationOrSpec: 'Instant reply',
        whatsappText: "Hello B'Canti Varkala, I would like assistance planning a stay and TRV pickup.",
      },
    ],
  },
  {
    slug: 'techstas-3d-saas-hero',
    category: 'interior',
    brandName: 'Techstas Global Innovations',
    stickyLabel: 'Techstas AI',
    eyebrow: 'AI & ERP Engineering',
    city: 'Thiruvananthapuram',
    district: 'Thejaswini · Technopark',
    headline: 'Enterprise AI & ERP, Engineered at 60 FPS.',
    subheadline:
      'Custom SaaS platforms, intelligent CRM pipelines, and cloud automation from Technopark.',
    phone: '+917511105995',
    displayPhone: '+91 75111 05995',
    whatsappDigits: '917511105995',
    prefilledInquiry:
      'Hello Techstas Technopark, I would like to schedule a technical discovery call for our SaaS/ERP build.',
    hours: 'Mon–Fri · 09:30–18:30 IST',
    highlights: ['Thejaswini Hub', 'AI & ERP SaaS', 'Fast Discovery'],
    offerings: [
      {
        id: 'erp-crm',
        title: 'Custom ERP & CRM',
        subtitle: 'Unified operations dashboards, billing workflows, and role-based portals',
        durationOrSpec: 'Enterprise SaaS',
        whatsappText: 'Hello Techstas, I would like to book a demo for a Custom ERP & CRM build.',
      },
      {
        id: 'ai-automation',
        title: 'AI Workflow Agents',
        subtitle: 'Automated document pipelines, analytics copilots, and API integrations',
        durationOrSpec: 'Applied AI',
        whatsappText: 'Hello Techstas, I would like to explore AI workflow automation for our team.',
      },
      {
        id: 'cloud-arch',
        title: 'SaaS Architecture Sprint',
        subtitle: 'Multi-tenant cloud infrastructure, security hardening, and SLA delivery',
        durationOrSpec: 'Technopark team',
        whatsappText: 'Hello Techstas, I would like to schedule a SaaS architecture consultation.',
      },
    ],
  },
  {
    slug: 'southloom-3d-kasavu-showcase',
    category: 'jewellery',
    brandName: 'Southloom · Gems of South',
    stickyLabel: 'Southloom · Gems',
    eyebrow: 'Handloom & Heritage Jewellery',
    city: 'Kowdiar',
    district: 'Thiruvananthapuram',
    headline: 'Heirloom Kasavu & Temple Craft, Curated.',
    subheadline:
      'Authentic Kerala handloom sarees, zari weaves, and companion Gems of South pairings.',
    phone: '+917012945209',
    displayPhone: 'southloom@gmail.com',
    whatsappDigits: '917012945209',
    prefilledInquiry:
      'Hello Southloom Kowdiar (southloom@gmail.com), I would like styling assistance for Kerala Kasavu handloom and jewellery pairings.',
    hours: 'Mon–Sun · 10:00–20:30 IST',
    highlights: ['Kowdiar Flagship', 'Pure Kasavu', 'Gems of South'],
    offerings: [
      {
        id: 'kasavu-sarees',
        title: 'Pure Zari Kasavu Sarees',
        subtitle: 'Handwoven Balaramapuram & Kerala cotton-silk weaves with tissue borders',
        durationOrSpec: 'Heirloom weave',
        whatsappText: 'Hello Southloom, I would like to view Pure Zari Kasavu Saree options.',
      },
      {
        id: 'gems-pairing',
        title: 'Gems of South Pairing',
        subtitle: 'Curated temple jewellery and heritage accents matched to your drape',
        durationOrSpec: 'Bespoke styling',
        whatsappText: 'Hello Southloom & Gems of South, I would like a jewellery pairing recommendation.',
      },
      {
        id: 'trousseau',
        title: 'Bridal & Festive Concierge',
        subtitle: 'Custom dhoti, set mundu, and family trousseau coordination in Kowdiar',
        durationOrSpec: 'WhatsApp order',
        whatsappText: 'Hello Southloom, I would like to coordinate a bridal or festive handloom order.',
      },
    ],
  },
  {
    slug: 'bloom-beyond-design',
    category: 'interior',
    brandName: 'Bloom & Beyond Design',
    stickyLabel: 'Bloom & Beyond',
    eyebrow: 'Architecture & Interior Studio',
    city: 'Dubai',
    district: 'UAE',
    headline: 'Spatial Clarity, Crafted for Modern Living.',
    subheadline:
      'Turnkey residential interiors, architectural planning, and bespoke material palettes tailored for Dubai.',
    phone: '+971507404584',
    displayPhone: '+971 50 740 4584',
    whatsappDigits: '971507404584',
    prefilledInquiry:
      'Hello Bloom & Beyond Design, I would like to schedule a consultation for a residential or commercial space in Dubai.',
    hours: 'Mon–Sat · 09:30–19:00 GST',
    highlights: ['Turnkey Interiors', 'Dubai Studio', '3D Visualization'],
    offerings: [
      {
        id: 'residential',
        title: 'Full Villa & Apartment Design',
        subtitle: 'Concept architecture, spatial zoning, lighting plans, and custom millwork',
        durationOrSpec: 'Concept to handover',
        whatsappText:
          'Hello Bloom & Beyond Design, I would like to discuss a full residential interior project.',
      },
      {
        id: 'commercial',
        title: 'Commercial & Retail Spaces',
        subtitle: 'Brand-aligned hospitality, office, and showroom environments with build supervision',
        durationOrSpec: 'Turnkey fit-out',
        whatsappText:
          'Hello Bloom & Beyond Design, I would like to enquire about a commercial or retail fit-out.',
      },
      {
        id: 'consultation',
        title: 'Studio Discovery Call',
        subtitle: 'Walk through layout options, material boards, timeline, and budget scope',
        durationOrSpec: '30 min · WhatsApp',
        whatsappText:
          'Hello Bloom & Beyond Design, I would like to book a 30-minute discovery call.',
      },
    ],
  },
  {
    slug: 'solis-dental-clinic',
    category: 'clinic',
    brandName: 'Solis Dental Clinic',
    stickyLabel: 'Solis Dental',
    eyebrow: 'Dental & Aesthetic Clinic',
    city: 'Dubai',
    district: 'UAE',
    headline: 'Gentle Precision, Confident Smiles.',
    subheadline:
      'Modern cosmetic dentistry, restorative care, and calm private consultations in Dubai.',
    phone: '+971564431309',
    displayPhone: '+971 56 443 1309',
    whatsappDigits: '971564431309',
    prefilledInquiry:
      'Hello Solis Dental Clinic, I would like to book a dental consultation.',
    hours: 'Mon–Sat · 10:00–20:00 GST',
    highlights: ['Cosmetic Care', 'Dubai Clinic', 'Direct WhatsApp'],
    offerings: [
      {
        id: 'smile-design',
        title: 'Cosmetic Smile Design',
        subtitle: 'Porcelain veneers, composite bonding, and professional whitening tailored to you',
        durationOrSpec: '45 min consult',
        whatsappText:
          'Hello Solis Dental Clinic, I would like to enquire about cosmetic smile design.',
      },
      {
        id: 'restorative',
        title: 'Implants & Restorative Care',
        subtitle: 'Digital scanning, ceramic crowns, and long-term structural tooth restoration',
        durationOrSpec: 'Specialist-led',
        whatsappText:
          'Hello Solis Dental Clinic, I would like to book a restorative dentistry consultation.',
      },
      {
        id: 'checkup',
        title: 'Preventive Checkup & Hygiene',
        subtitle: 'Comprehensive oral exam, gentle scaling, and personalized care planning',
        durationOrSpec: 'Priority slot',
        whatsappText:
          'Hello Solis Dental Clinic, I would like to book a preventive checkup and cleaning.',
      },
    ],
  },
  {
    slug: 'casa-branca-resort',
    category: 'interior',
    brandName: 'Casa Branca Resort',
    stickyLabel: 'Casa Branca',
    eyebrow: 'Coastal Boutique Resort',
    city: 'Varkala',
    district: 'Kerala',
    headline: 'Slow Coastal Mornings, Booked Direct.',
    subheadline:
      'Calm boutique suites near the Varkala cliffs with direct WhatsApp room enquiries and zero platform fees.',
    phone: '+919762091153',
    displayPhone: '+91 97620 91153',
    whatsappDigits: '919762091153',
    prefilledInquiry:
      'Hello Casa Branca Resort, I would like to check room availability and direct rates in Varkala.',
    hours: 'Check-in 13:00 · Check-out 11:00 IST',
    highlights: ['Varkala, Kerala', 'Direct Rates', 'Instant WhatsApp'],
    offerings: [
      {
        id: 'suites',
        title: 'Boutique Suites & Rooms',
        subtitle: 'Airy coastal stays with private seating and relaxed Varkala hospitality',
        durationOrSpec: 'Direct booking',
        whatsappText:
          'Hello Casa Branca Resort, I would like to check suite availability and rates.',
      },
      {
        id: 'escapes',
        title: 'Weekend & Extended Stays',
        subtitle: 'Custom direct rates for couples, solo travellers, and longer coastal stays',
        durationOrSpec: 'Flexible dates',
        whatsappText:
          'Hello Casa Branca Resort, I would like direct rates for a multi-night stay.',
      },
      {
        id: 'local',
        title: 'Varkala Stay Concierge',
        subtitle: 'Airport pickup guidance, beach access tips, and seamless check-in support',
        durationOrSpec: '24/7 support',
        whatsappText:
          'Hello Casa Branca Resort, I have a question about check-in and Varkala transfers.',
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
  const baseText =
    selectedOffering?.whatsappText ??
    (selectedOffering
      ? `${client.prefilledInquiry} (${selectedOffering.title})`
      : client.prefilledInquiry);
  return `https://wa.me/${digits}?text=${encodeURIComponent(baseText)}`;
}
