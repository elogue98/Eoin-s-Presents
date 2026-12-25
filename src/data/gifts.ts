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

export type GiftLink = { href: string; label: string };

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
  /** Optional round sticker on the poster, e.g. a city name. Decorative. */
  badge?: string;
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
    subtitle: 'at Café Capitale, with Black Potion Coffee',
    badge: 'Bruxelles',
    message:
      'Happy Christmas, Conor and Maria! A coffee tasting for the two of you at Café Capitale in Brussels. It’s all paid for: just pick a Saturday that suits and email them to confirm it.',
    sections: [
      {
        heading: 'How to book',
        items: [
          'Pick one of the Saturdays below',
          'Email **office@bpc.coffee** to confirm your date',
          'Save or print your voucher and bring it along',
        ],
      },
      {
        heading: 'Pick a Saturday',
        items: [
          { label: '26 December', detail: '2026' },
          { label: '2, 16 or 30 January', detail: '2027' },
          { label: '13 or 27 February', detail: '2027' },
          { label: '6 or 20 March', detail: '2027' },
        ],
      },
      {
        heading: 'The details',
        items: [
          { label: 'Guided coffee cupping', detail: 'For two' },
          { label: 'Time', detail: '09:30 – 11:00' },
          { label: 'Language', detail: 'French / English' },
          '**Café Capitale**, Rue du Midi 45, 1000 Brussels',
        ],
      },
    ],
    links: [
      { href: '/conor-maria-coffee-cupping.pdf', label: 'Open your voucher (PDF)' },
      {
        href: `mailto:office@bpc.coffee?subject=${encodeURIComponent('Coffee cupping for two: Conor & Maria')}&body=${encodeURIComponent('Bonjour,\r\n\r\nWe have a gift voucher for a coffee cupping for two at Café Capitale, from Eoin. We would like to come on Saturday [date], 09:30 – 11:00.\r\n\r\nMerci,\r\nConor & Maria')}`,
        label: 'Email to confirm a date',
      },
      {
        href: 'https://blackpotioncoffee.com/products/coffee-cupping-at-cafe-capitale?variant=58535121060183',
        label: 'See the coffee tasting',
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
