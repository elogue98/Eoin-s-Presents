/**
 * Gift content. Each gift lives at `/:slug` and is only reachable by its link —
 * the landing page never lists recipients outside local development.
 *
 * Copy rules: no prices or voucher codes, and don't imply anything has been
 * bought or booked unless it has.
 */

export type GiftTheme = 'evergreen' | 'cafe';

/** A plain line (supports **bold**), or a menu-style line with a right-hand detail. */
export type GiftItem = string | { label: string; detail: string };

export type GiftSection = {
  heading: string;
  items: GiftItem[];
};

/** `minor` links show as small text rather than a button. */
export type GiftLink = { href: string; label: string; minor?: boolean };

/** Dates to choose from; tapping one starts an email asking for that date. */
export type GiftBooking = {
  email: string;
  /** ISO dates (YYYY-MM-DD). Ones that have passed are hidden. */
  dates: string[];
  subject: string;
  body: (date: string) => string;
  /** Time and place; line breaks are kept. */
  details: string;
};

export type Gift = {
  slug: string;
  recipientName: string;
  theme: GiftTheme;
  title: string;
  subtitle?: string;
  /** A personal note, shown as the first thing on the card. */
  message?: string;
  intro?: string;
  heroImage?: string;
  booking?: GiftBooking;
  sections: GiftSection[];
  links?: GiftLink[];
  signOff: string;
};

const mourneClimbing = {
  title: 'Intro to Outdoor Rock Climbing – Mourne Mountains',
  intro:
    'A full-day guided outdoor climbing experience for beginners or indoor climbers ready for real rock. Scenic cliffs, fresh air, real adventure. A proper day out in one of Northern Ireland’s most stunning locations.',
  heroImage: '/mournes-climb.svg',
  sections: [
    {
      heading: 'What’s Included',
      items: [
        'Fitting a climbing harness & equipment overview',
        'Introduction to the **belay system**',
        '**Full day of outdoor climbing**',
        'Stunning **Mourne Mountains location**',
      ],
    },
    {
      heading: 'Suggested 2026 Dates',
      items: ['Sunday 8th March 2026', 'Sunday 12th April 2026'],
    },
  ],
} satisfies Partial<Gift>;

export const gifts: Gift[] = [
  {
    // Slug stays 'brother' so Conor's existing link keeps working.
    slug: 'brother',
    recipientName: 'Conor & Maria',
    theme: 'cafe',
    title: 'Coffee cupping',
    subtitle: 'at Café Capitale, Brussels',
    message: 'A coffee tasting for the two of you. It’s all paid for, just pick a Saturday!',
    booking: {
      email: 'office@bpc.coffee',
      dates: [
        '2026-12-26',
        '2027-01-02',
        '2027-01-16',
        '2027-01-30',
        '2027-02-13',
        '2027-02-27',
        '2027-03-06',
        '2027-03-20',
      ],
      subject: 'Coffee cupping for two: Conor & Maria',
      body: (date) =>
        `Bonjour,\r\n\r\nWe have a gift voucher for a coffee cupping for two at Café Capitale, from Eoin. We would like to come on ${date}, 09:30 – 11:00.\r\n\r\nMerci,\r\nConor & Maria`,
      details: '09:30 – 11:00, in French or English\nRue du Midi 45, 1000 Brussels',
    },
    sections: [],
    links: [
      { href: '/conor-maria-coffee-cupping.pdf', label: 'Open your voucher' },
      {
        href: 'https://blackpotioncoffee.com/products/coffee-cupping-at-cafe-capitale?variant=58535121060183',
        label: 'What’s a cupping?',
        minor: true,
      },
    ],
    signOff: '— Eoin',
  },
  {
    slug: 'mark',
    recipientName: 'Mark',
    theme: 'evergreen',
    ...mourneClimbing,
    signOff: 'Merry Christmas!',
  },
  {
    slug: 'mum',
    recipientName: 'Mum',
    theme: 'evergreen',
    title: 'Cookery Class for Two – Waterman House',
    subtitle: 'Niall McKenna’s Cookery School, Belfast',
    intro:
      'A hands-on cookery class we’ll do together at Waterman House. We’ll pick the theme later—just a fun day cooking, learning, and eating side by side.',
    sections: [
      {
        heading: 'What’s Planned',
        items: ['Cookery class for two at Waterman House'],
      },
      {
        heading: 'Notes & Dates',
        items: [
          'Venue: Waterman House, Belfast',
          'We’ll pick the class and date when you’re ready',
        ],
      },
    ],
    signOff: 'Merry Christmas!',
  },
];

export function getGiftBySlug(slug: string): Gift | undefined {
  return gifts.find((gift) => gift.slug.toLowerCase() === slug.toLowerCase());
}
