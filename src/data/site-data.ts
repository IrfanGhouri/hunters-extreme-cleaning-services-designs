export const CONTACT = {
  brandName: "Hunter's Extreme",
  phoneDisplay: "(253) 239-8719",
  phoneHref: "tel:+12532398719",
  email: "NickHunter70@gmail.com",
  emailHref: "mailto:NickHunter70@gmail.com",
  hours: "Mon - Sat, 7:30 AM - 6:30 PM",
} as const;

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  details: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "house-cleaning",
    title: "House Cleaning",
    shortDesc:
      "Weekly, bi-weekly, or one-time home cleaning handled with steady attention to kitchens, bathrooms, and living rooms.",
    details:
      "We dust trim and sills, wipe counters and cabinet fronts, scrub showers and sinks, and vacuum and mop every floor so your home feels calm when you walk in.",
    highlights: [
      "Kitchens, appliances, and countertops",
      "Bathrooms, tile, glass, and fixtures",
      "Vacuuming, mopping, and baseboard wipe-down",
    ],
    image: "/images/service-house-cleaning.jpg",
    imageAlt: "Clean sunlit residential kitchen counter and dining space",
  },
  {
    id: "carpet-cleaning",
    title: "Carpet Cleaning",
    shortDesc:
      "Deep hot-water extraction that lifts tracked-in soil, pet hair, and everyday stains without leaving heavy residue behind.",
    details:
      "Traffic lanes, stairs, and family rooms hold onto grit that regular vacuuming leaves behind. We pre-treat problem areas and rinse thoroughly so carpets dry clean and soft.",
    highlights: [
      "Pre-treatment for high-traffic lanes and spots",
      "Hot-water extraction with controlled moisture",
      "Safe around kids and household pets",
    ],
    image: "/images/service-carpet-cleaning.jpg",
    imageAlt: "Freshly deep-cleaned beige living room carpet with clean lines",
  },
  {
    id: "moving",
    title: "Moving",
    shortDesc:
      "Careful local loading, transport, and unloading for houses and apartments — handled cleanly from doorway to doorway.",
    details:
      "We pad furniture, protect floors and doorframes, load boxes in order, and place everything in the right room at your new address without rushing.",
    highlights: [
      "Local residential and apartment moves",
      "Blanket-wrapped furniture and floor care",
      "Optional pairing with our move-out clean",
    ],
    image: "/images/service-moving.jpg",
    imageAlt: "Neatly taped moving boxes and folded blankets in a bright foyer",
  },
  {
    id: "move-out-clean",
    title: "Move Out Clean",
    shortDesc:
      "Complete empty-home cleaning from inside cabinets and appliances down to baseboards, ready for inspection or handover.",
    details:
      "Whether you are turning in rental keys or preparing a house for closing, we clean the places normal upkeep skips: inside drawers, ovens, fridges, closets, and window tracks.",
    highlights: [
      "Inside cabinets, drawers, and closets",
      "Oven, fridge, and range hood detail",
      "Baseboards, doors, blinds, and floors",
    ],
    image: "/images/service-move-out.jpg",
    imageAlt: "Empty sunlit apartment room with gleaming clean hardwood floors",
  },
  {
    id: "commercial-cleaning",
    title: "Commercial Cleaning",
    shortDesc:
      "Dependable after-hours cleaning for local offices, studios, and small businesses so workspaces stay tidy and welcoming.",
    details:
      "We work around your business hours to keep entryways, desks, breakrooms, glass partitions, and restrooms consistently clean for staff and visitors.",
    highlights: [
      "Evening and weekend scheduling",
      "Reception, desks, breakrooms, and restrooms",
      "Consistent local crew you recognize",
    ],
    image: "/images/service-commercial.jpg",
    imageAlt: "Clean modern local office reception and conference area",
  },
];

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export const FOUR_STEPS: StepItem[] = [
  {
    number: "01",
    title: "Get in Touch",
    description:
      "Call (253) 239-8719 or email NickHunter70@gmail.com and let us know what rooms or services you need.",
  },
  {
    number: "02",
    title: "Straightforward Quote",
    description:
      "We ask a few practical questions about square footage and condition, then share a clear price and arrival window.",
  },
  {
    number: "03",
    title: "We Do the Work",
    description:
      "Our local crew shows up on time with supplies ready and works carefully from top to bottom.",
  },
  {
    number: "04",
    title: "Final Check Together",
    description:
      "Before we load up, we walk through the finished space with you to make sure everything looks right.",
  },
];

export interface BeforeAfterPair {
  id: string;
  label: string;
  caption: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  {
    id: "kitchen",
    label: "Kitchen Deep Clean",
    caption:
      "Cooktop grease, counter rings, and daily buildup cleared down to clean stone and stainless steel.",
    beforeImage: "/images/before-kitchen.jpg",
    afterImage: "/images/service-house-cleaning.jpg",
    beforeAlt: "Kitchen countertop and cooktop with everyday spills and clutter before cleaning",
    afterAlt: "Spotless cleaned residential kitchen countertop and sink",
  },
  {
    id: "carpet",
    label: "Carpet Extraction",
    caption:
      "High-traffic hallway soil and coffee spots lifted with hot-water extraction and thorough grooming.",
    beforeImage: "/images/before-carpet.jpg",
    afterImage: "/images/service-carpet-cleaning.jpg",
    beforeAlt: "Worn beige hallway carpet with traffic paths and stain before cleaning",
    afterAlt: "Bright freshly extracted beige carpet with clean groom lines",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const BASE_FAQS: FaqItem[] = [
  {
    question: "Do I need to provide cleaning supplies or equipment?",
    answer:
      "No. We bring our own vacuums, microfiber cloths, mops, and cleaning solutions. If you prefer a specific product for natural stone or hardwood floors, just leave it out and let us know.",
  },
  {
    question: "Can I book moving and move-out cleaning together?",
    answer:
      "Yes. Many local families have us move their furniture first and follow right behind with a full move-out clean and carpet cleaning so everything is handled by one team.",
  },
  {
    question: "How far ahead should I schedule?",
    answer:
      "For regular house or carpet cleaning, a few days notice is usually enough. For end-of-month move-out cleans or moving days, calling one to two weeks ahead gives you the best choice of times.",
  },
  {
    question: "Do I have to be home while you clean?",
    answer:
      "That is completely up to you. You can let us in at the start, leave a door code or key instructions, and come back to a finished home.",
  },
  {
    question: "How do I get an estimate?",
    answer:
      "Call or text (253) 239-8719 or send a quick note to NickHunter70@gmail.com with your city, approximate home size, and the service you need.",
  },
];

export interface LocationRoute {
  slug: string;
  href: string;
  city: string;
  designLabel: string;
}

export const LOCATION_ROUTES: LocationRoute[] = [
  { slug: "puyallup", href: "/", city: "Puyallup", designLabel: "Puyallup" },
  { slug: "tacoma", href: "/tacoma", city: "Tacoma", designLabel: "Tacoma" },
  { slug: "renton", href: "/renton", city: "Renton", designLabel: "Renton" },
  { slug: "seattle", href: "/seattle", city: "Seattle", designLabel: "Seattle" },
  {
    slug: "bonney-lake",
    href: "/bonney-lake",
    city: "Bonney Lake",
    designLabel: "Bonney Lake",
  },
];

export const SERVICE_AREAS_BY_CITY = {
  puyallup: [
    "Puyallup",
    "South Hill",
    "Downtown Puyallup",
    "Sumner",
    "Edgewood",
    "Milton",
    "Fife",
    "Tacoma",
    "Bonney Lake",
    "Renton",
    "Seattle",
  ],
  tacoma: [
    "Tacoma",
    "North End",
    "Proctor",
    "Stadium District",
    "University Place",
    "Fircrest",
    "Ruston",
    "Puyallup",
    "Bonney Lake",
    "Renton",
    "Seattle",
  ],
  renton: [
    "Renton",
    "Renton Highlands",
    "Kennydale",
    "Fairwood",
    "Benson Hill",
    "Tukwila",
    "Kent",
    "Seattle",
    "Tacoma",
    "Puyallup",
    "Bonney Lake",
  ],
  seattle: [
    "Seattle",
    "West Seattle",
    "Ballard",
    "Queen Anne",
    "Capitol Hill",
    "Beacon Hill",
    "Columbia City",
    "Renton",
    "Tacoma",
    "Puyallup",
    "Bonney Lake",
  ],
  bonneyLake: [
    "Bonney Lake",
    "Lake Tapps",
    "Tehaleh",
    "Sumner",
    "Buckley",
    "Orting",
    "Prairie Ridge",
    "Puyallup",
    "Tacoma",
    "Renton",
    "Seattle",
  ],
} as const;
