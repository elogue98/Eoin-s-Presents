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

/** Longer details, tucked behind a text button showing `title`. */
export type GiftInfo = {
  title: string;
  intro: string[];
  facts: { label: string; detail: string }[];
  notes: string[];
};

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
  /** Shown before the name on the card. Defaults to "Happy Christmas". */
  greeting?: string;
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
  info?: GiftInfo;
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
    greeting: 'Merry Christmas',
    theme: 'cafe',
    title: 'Coffee cupping',
    subtitle: 'at Café Capitale, Brussels',
    message: 'A coffee tasting for the two of you. Just pick a Saturday!',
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
      subject: 'Cupping booking, order #1224',
      body: (date) =>
        `Bonjour,\r\n\r\nWe’d like to book our coffee cupping at Café Capitale for ${date} at 09:30, please. It’s for two people, order #1224 (XMAS gift - cupping).\r\n\r\nCould you confirm that this date works?\r\n\r\nMerci,\r\nConor & Maria`,
      details: 'Saturdays at 09:30, in French or English\nRue du Midi 45, 1000 Brussels',
    },
    sections: [],
    links: [{ href: '/conor-maria-coffee-cupping.pdf', label: 'Open your voucher' }],
    info: {
      title: 'What’s a cupping?',
      intro: [
        'Join our coffee tasting and roastery tour to explore the world of coffee. You will taste different coffees from different origins and learn how we at Black Potion Roasters highlight the natural flavours of coffee.',
        'As part of the event you will take part in a cupping session – a method of brewing and tasting coffee that allows us to closely analyse and compare its flavour, aroma, and mouthfeel.',
        'We will also give you a tour of our roastery, where you will get an inside look at how we work. During the tour, we will guide you through the different steps of the roasting process.',
        'No prior knowledge or experience is required. This course is for anyone who loves coffee and wants to learn more.',
      ],
      facts: [
        { label: 'Language', detail: 'French • English' },
        { label: 'Duration', detail: 'Up to 75 minutes' },
        { label: 'Time', detail: 'We start at 09:30 on Saturdays' },
        { label: 'Location', detail: 'Rue du Midi, 45, Brussels' },
        {
          label: 'Accessibility',
          detail:
            'We are located on the second Bar, in front of the roaster machine. Please feel free to let us know about any accessibility needs or if you have questions regarding this.',
        },
      ],
      notes: [
        'Please note that your booking is binding, and the full fee applies even if you’re unable to attend, as your place is reserved especially for you.',
        'Join us at the tasting table and explore coffees from the current collection. We’ll talk about where they come from, how they were processed, and different ways to brew them. Our tastings are relaxed and small-scale, with plenty of room to ask questions, taste together, and learn a little more about coffee.',
      ],
    },
    signOff: 'Love from Eoin',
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
