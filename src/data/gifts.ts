/**
 * Gift content. Each gift lives at `/:slug` and is only reachable by its link —
 * the landing page never lists recipients outside local development.
 *
 * Copy rules: no prices, voucher codes or wording that implies anything has
 * already been bought or booked.
 */

export type GiftTheme = 'evergreen' | 'cafe';

/** A plain line (supports **bold**), or a menu-style line with a right-hand detail. */
export type GiftItem = string | { label: string; detail: string };

export type GiftSection = {
  heading: string;
  items: GiftItem[];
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
  /** Optional round sticker on the poster, e.g. a city name. Decorative. */
  badge?: string;
  sections: GiftSection[];
  link?: { href: string; label: string };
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
    recipientName: 'Conor',
    theme: 'cafe',
    title: 'Coffee cupping',
    subtitle: 'at Café Capitale, with Black Potion Coffee',
    badge: 'Bruxelles',
    message:
      'Happy Christmas, Conor! A wee something for when you get to Brussels: a coffee tasting and a look around the roastery at Café Capitale. You can pick a Saturday once you’re settled.',
    sections: [
      {
        heading: 'On the menu',
        items: [
          { label: 'Guided coffee cupping', detail: 'Tasting' },
          { label: 'A look around the roastery', detail: 'Tour' },
          { label: 'Start to finish', detail: 'Up to 75 min' },
        ],
      },
      {
        heading: 'When',
        items: [{ label: 'Open date', detail: 'Your pick' }],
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
