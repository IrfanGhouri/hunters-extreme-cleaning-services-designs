import type {
  BeforeAfterPair,
  FaqItem,
  ServiceItem,
  StepItem,
} from "./site-data";

export type CityKey =
  | "puyallup"
  | "tacoma"
  | "renton"
  | "seattle"
  | "bonneyLake";

export interface CityContentBundle {
  services: ServiceItem[];
  steps: StepItem[];
  beforeAfter: BeforeAfterPair[];
  faqs: FaqItem[];
}

export const CITY_CONTENT: Record<CityKey, CityContentBundle> = {
  puyallup: {
    services: [
      {
        id: "house-cleaning",
        title: "House Cleaning",
        shortDesc:
          "Steady weekly, bi-weekly, or one-time upkeep for Puyallup kitchens, baths, bedrooms, and family rooms.",
        details:
          "We wipe countertops and cabinet fronts, scrub tubs and sinks, dust windowsills and trim, and leave hardwood and tile floors dry and streak-free so your home feels settled.",
        highlights: [
          "Kitchens, sinks, stovetops, and cabinet faces",
          "Bathrooms, tile grout, mirrors, and chrome",
          "Vacuuming, damp mopping, and baseboard dusting",
        ],
        image: "/images/service-house-cleaning.jpg",
        imageAlt: "Clean sunlit residential kitchen counter and dining space",
      },
      {
        id: "carpet-cleaning",
        title: "Carpet Cleaning",
        shortDesc:
          "Deep hot-water extraction that pulls tracked-in dirt, pet hair, and dull lanes out of Puyallup carpets.",
        details:
          "Between rainy yards and busy hallways, carpet fibers hold grit regular vacuums miss. We pre-treat worn paths and extract cleanly without soaking your padding.",
        highlights: [
          "Spot treatment for stairs and hallway lanes",
          "Thorough rinse that leaves no sticky film",
          "Gentle around family members and pets",
        ],
        image: "/images/service-carpet-cleaning.jpg",
        imageAlt: "Freshly deep-cleaned beige living room carpet with clean lines",
      },
      {
        id: "moving",
        title: "Moving",
        shortDesc:
          "Careful local loading, driving, and room-by-room unloading for homes and apartments in Pierce County.",
        details:
          "We wrap furniture with padded blankets, protect corners and entry floors, load boxes sensibly, and place heavy pieces where you want them in your new place.",
        highlights: [
          "Houses, townhomes, and apartment moves",
          "Furniture padding and doorway protection",
          "Easy to combine with a move-out clean",
        ],
        image: "/images/service-moving.jpg",
        imageAlt: "Neatly taped moving boxes and folded blankets in a bright foyer",
      },
      {
        id: "move-out-clean",
        title: "Move Out Clean",
        shortDesc:
          "Top-to-bottom empty-home cleaning covering inside cabinets, ovens, closets, and baseboards before key handoff.",
        details:
          "When you are closing on a South Hill house or turning in rental keys downtown, we clean the spots everyday upkeep skips so the space is genuinely ready for the next walkthrough.",
        highlights: [
          "Inside kitchen and bath cabinets and drawers",
          "Oven interior, refrigerator shelves, and vents",
          "Window tracks, blinds, doors, and floors",
        ],
        image: "/images/service-move-out.jpg",
        imageAlt: "Empty sunlit apartment room with gleaming clean hardwood floors",
      },
      {
        id: "commercial-cleaning",
        title: "Commercial Cleaning",
        shortDesc:
          "Quiet after-hours cleaning for Puyallup offices, clinics, and local storefronts that need steady care.",
        details:
          "We schedule around your workday so front desks, meeting rooms, break areas, and restrooms look tidy before your staff unlocks the door in the morning.",
        highlights: [
          "Evening or weekend cleaning windows",
          "Lobbies, workstations, breakrooms, and baths",
          "Reliable local crew you recognize each week",
        ],
        image: "/images/service-commercial.jpg",
        imageAlt: "Clean modern local office reception and conference area",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Call or Email Us",
        description:
          "Reach us at (253) 239-8719 or NickHunter70@gmail.com and share which rooms or services are on your list.",
      },
      {
        number: "02",
        title: "Clear Upfront Price",
        description:
          "We talk through home size, priorities, and timing in Puyallup, then give you a plain quote before booking.",
      },
      {
        number: "03",
        title: "Steady On-Site Work",
        description:
          "Our crew arrives on schedule with tools and supplies stocked and works methodically through every room.",
      },
      {
        number: "04",
        title: "Walkthrough Before We Go",
        description:
          "Once finished, we check the space with you so any small touch-up gets handled right on the spot.",
      },
    ],
    beforeAfter: [
      {
        id: "kitchen",
        label: "Kitchen Deep Clean",
        caption:
          "Stovetop splatters, counter crumbs, and sink buildup cleared away for a bright, usable kitchen.",
        beforeImage: "/images/before-kitchen.jpg",
        afterImage: "/images/service-house-cleaning.jpg",
        beforeAlt: "Puyallup kitchen counter and cooktop before deep cleaning",
        afterAlt: "Spotless cleaned residential kitchen countertop and sink",
      },
      {
        id: "carpet",
        label: "Carpet Extraction",
        caption:
          "Dark hallway traffic lanes and coffee marks lifted with warm-water extraction and fresh grooming.",
        beforeImage: "/images/before-carpet.jpg",
        afterImage: "/images/service-carpet-cleaning.jpg",
        beforeAlt: "Worn beige hallway carpet with traffic paths before cleaning",
        afterAlt: "Bright freshly extracted beige carpet with clean groom lines",
      },
    ],
    faqs: [
      {
        question: "Do I need to supply vacuums or cleaning products?",
        answer:
          "No. We show up with our own vacuums, fresh microfiber cloths, mops, and solutions. If you prefer a particular wood or stone cleaner on your surfaces, leave it on the counter and we will use it.",
      },
      {
        question: "Can one crew handle both moving and move-out cleaning in Puyallup?",
        answer:
          "Yes. Many South Hill and Sumner families book our moving crew first and have us follow right behind with the empty-home clean and carpet extraction.",
      },
      {
        question: "How early should I book a Puyallup appointment?",
        answer:
          "A few days ahead usually works for standard house or carpet cleaning. For end-of-month moves and full move-out cleans, calling one to two weeks ahead gives you more open slots.",
      },
      {
        question: "Do I need to stay at the house while you work?",
        answer:
          "Not at all. You can greet us at the door or share keypad instructions, then return once everything is locked up and clean.",
      },
      {
        question: "How do you price a cleaning or moving job?",
        answer:
          "Call (253) 239-8719 or email NickHunter70@gmail.com with your approximate square footage and what you want done, and we will give you a straightforward estimate.",
      },
    ],
  },

  tacoma: {
    services: [
      {
        id: "house-cleaning",
        title: "House Cleaning",
        shortDesc:
          "Careful recurring or one-time cleaning suited to Tacoma craftsman houses, bungalows, and condos.",
        details:
          "Older woodwork, tall baseboards, busy mudrooms, and lived-in kitchens take patience. We clean counters, baths, trim, and floors thoroughly without rushing through corners.",
        highlights: [
          "Gentle care for natural wood trim and floors",
          "Detailed kitchen counters, range tops, and sinks",
          "Sanitized baths, glass showers, and mirrors",
        ],
        image: "/images/service-house-cleaning.jpg",
        imageAlt: "Freshly cleaned kitchen island and dining room",
      },
      {
        id: "carpet-cleaning",
        title: "Carpet Cleaning",
        shortDesc:
          "Hot-water carpet cleaning that clears Tacoma rain mud, pet dander, and packed-down hallway lanes.",
        details:
          "Wet boots and daily foot traffic leave carpets dull over time. We treat stubborn spots first, extract deep soil evenly, and keep drying times reasonable.",
        highlights: [
          "Mud, coffee, and traffic-lane pre-treatment",
          "Balanced extraction that protects carpet backing",
          "Clean, fresh feel with no heavy perfume",
        ],
        image: "/images/service-carpet-cleaning.jpg",
        imageAlt: "Freshly cleaned residential living room carpet",
      },
      {
        id: "moving",
        title: "Moving",
        shortDesc:
          "Dependable local moving across Tacoma neighborhoods — careful on narrow stairs, porches, and hallways.",
        details:
          "From North End craftsman stairs to Proctor apartments, we wrap heavy items in moving blankets, protect floors, and unload boxes into the rooms where they belong.",
        highlights: [
          "Experienced with older homes and tight entries",
          "Blanket wrapping for tables, dressers, and frames",
          "Optional follow-up move-out clean",
        ],
        image: "/images/service-moving.jpg",
        imageAlt: "Neat taped moving boxes stacked cleanly in a foyer",
      },
      {
        id: "move-out-clean",
        title: "Move Out Clean",
        shortDesc:
          "Detailed empty-residence cleaning built for landlord checklists, property turnovers, and home sales.",
        details:
          "Once furniture is out, every smudge and dust line shows. We clean inside cupboards, scrub ovens and refrigerators, wipe window sills, and finish every floor cleanly.",
        highlights: [
          "Full cupboard, pantry, and closet wipe-down",
          "Deep oven, fridge, and hood degreasing",
          "Baseboards, light switches, sills, and floors",
        ],
        image: "/images/service-move-out.jpg",
        imageAlt: "Empty sunlit apartment ready for handover with clean floors",
      },
      {
        id: "commercial-cleaning",
        title: "Commercial Cleaning",
        shortDesc:
          "Consistent evening and weekend cleaning for Tacoma offices, studios, and neighborhood storefronts.",
        details:
          "Keep customer lobbies, shared desks, breakrooms, and restrooms fresh without disrupting your workday. Same dependable crew, clear checklist each visit.",
        highlights: [
          "Flexible after-hours schedules around your team",
          "Polished floors, clear glass, and tidy desks",
          "Direct local contact whenever needs change",
        ],
        image: "/images/service-commercial.jpg",
        imageAlt: "Spotless local commercial office lobby and glass meeting room",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Tell Us What You Need",
        description:
          "Call (253) 239-8719 or write NickHunter70@gmail.com with your Tacoma neighborhood and the work you want handled.",
      },
      {
        number: "02",
        title: "Agree on Scope & Rate",
        description:
          "We confirm room count, special requests, and your preferred day, then share a clear total with no hidden extras.",
      },
      {
        number: "03",
        title: "We Show Up & Get It Done",
        description:
          "Our crew arrives within the promised window, protects your floors, and completes the checklist thoroughly.",
      },
      {
        number: "04",
        title: "Check Every Room Together",
        description:
          "Before locking up, we review the finished rooms with you so you know the job is truly complete.",
      },
    ],
    beforeAfter: [
      {
        id: "kitchen",
        label: "Tacoma Kitchen Refresh",
        caption:
          "Everyday cooking film, coffee rings, and cluttered counter spots cleared back to clean stone and stainless.",
        beforeImage: "/images/before-kitchen.jpg",
        afterImage: "/images/service-house-cleaning.jpg",
        beforeAlt: "Residential kitchen counter and cooktop prior to cleaning",
        afterAlt: "Clean gleaming residential kitchen counter and sink",
      },
      {
        id: "carpet",
        label: "Hallway Carpet Extraction",
        caption:
          "Tracked-in soil and flattened fibers along a busy walkway lifted clean and brushed even.",
        beforeImage: "/images/before-carpet.jpg",
        afterImage: "/images/service-carpet-cleaning.jpg",
        beforeAlt: "Soiled hallway carpet showing dark traffic paths before extraction",
        afterAlt: "Clean refreshed hallway carpet after hot-water extraction",
      },
    ],
    faqs: [
      {
        question: "Are you careful with older hardwood floors and wood trim in Tacoma homes?",
        answer:
          "Yes. Many North End, Proctor, and Stadium District homes have original fir or oak floors. We use damp microfiber methods and gentle cleaners instead of harsh soaking mops.",
      },
      {
        question: "Do you clean both apartments and full family homes in Tacoma?",
        answer:
          "We clean single-bedroom apartments, multi-story craftsman houses, rental turnovers, and small commercial spaces across Tacoma, University Place, and Fircrest.",
      },
      {
        question: "Can I pair carpet cleaning with a move-out clean?",
        answer:
          "Yes. Scheduling both together saves a second trip — we finish dusting and scrubbing first, then extract the carpets last so nobody walks across fresh fibers.",
      },
      {
        question: "What if I need to reschedule a recurring cleaning visit?",
        answer:
          "Just call or email us a day or two ahead and we will move your visit to another day that fits your week.",
      },
      {
        question: "How long do freshly cleaned carpets take to dry?",
        answer:
          "Most rooms dry within four to six hours depending on airflow and indoor humidity. Running a fan or cracking a window helps them dry even faster.",
      },
    ],
  },

  renton: {
    services: [
      {
        id: "house-cleaning",
        title: "House Cleaning",
        shortDesc:
          "Practical home cleaning for Renton families who want kitchens, baths, and living areas kept in good order.",
        details:
          "Whether you want bi-weekly help to stay ahead of laundry-week dust or a thorough seasonal reset, we clean kitchens, bathrooms, bedrooms, and floors with steady focus.",
        highlights: [
          "Weekly, bi-weekly, or single-visit options",
          "Clean counters, appliances, sinks, and tubs",
          "Dust-free sills, ledges, and vacuumed floors",
        ],
        image: "/images/service-house-cleaning.jpg",
        imageAlt: "Clean bright kitchen counter and dining area",
      },
      {
        id: "carpet-cleaning",
        title: "Carpet Cleaning",
        shortDesc:
          "Deep extraction for stairs, bedrooms, and family rooms across Renton Highlands, Fairwood, and Kennydale.",
        details:
          "Everyday spills and hallway grit wear carpet fibers down quickly. Our hot-water rinse lifts trapped dirt cleanly so rooms smell fresh and feel soft underfoot.",
        highlights: [
          "Pre-spotting on stairs and play areas",
          "Low-residue extraction for cleaner fibers",
          "Works well for both upkeep and move-outs",
        ],
        image: "/images/service-carpet-cleaning.jpg",
        imageAlt: "Clean freshly groomed beige residential carpet",
      },
      {
        id: "moving",
        title: "Moving",
        shortDesc:
          "Organized local moves around Renton and South King County — loaded securely and placed room by room.",
        details:
          "Moving day runs smoother when nothing gets rushed. We blanket-wrap furniture, stack boxes securely, and place your belongings right where you need them.",
        highlights: [
          "Home, townhome, and condo relocations",
          "Padded protection for furniture and railings",
          "Smooth handoff into move-out cleaning",
        ],
        image: "/images/service-moving.jpg",
        imageAlt: "Packed moving boxes and blankets neatly arranged by doorway",
      },
      {
        id: "move-out-clean",
        title: "Move Out Clean",
        shortDesc:
          "Empty-unit and empty-house cleaning designed to leave rentals and listings inspection ready.",
        details:
          "We clean inside every cabinet and drawer, tackle oven and fridge buildup, wipe baseboards and doors, and wash floors so you can hand over keys with confidence.",
        highlights: [
          "Cabinets, drawers, and pantry shelves wiped inside",
          "Inside oven, fridge, microwave, and range hood",
          "Baseboards, window tracks, fixtures, and floors",
        ],
        image: "/images/service-move-out.jpg",
        imageAlt: "Empty spotless apartment living space with shining wood floors",
      },
      {
        id: "commercial-cleaning",
        title: "Commercial Cleaning",
        shortDesc:
          "Steady after-hours janitorial care for Renton offices, medical suites, and small business spaces.",
        details:
          "We keep front entries, conference tables, kitchenettes, glass doors, and restrooms consistently clean outside business hours so your staff starts each day fresh.",
        highlights: [
          "Scheduled evenings or weekends",
          "Trash removal, surface wipe-down, and floor care",
          "Direct communication with a local lead",
        ],
        image: "/images/service-commercial.jpg",
        imageAlt: "Tidy modern office reception and glass conference room",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Send a Quick Note or Call",
        description:
          "Contact (253) 239-8719 or NickHunter70@gmail.com with your Renton area, home size, and service needed.",
      },
      {
        number: "02",
        title: "Get a Plain Estimate",
        description:
          "We review what needs extra attention and share a straightforward price along with open arrival times.",
      },
      {
        number: "03",
        title: "Thorough Crew Visit",
        description:
          "Our team brings supplies and equipment, works carefully room by room, and respects your furniture and floors.",
      },
      {
        number: "04",
        title: "Inspect the Finished Space",
        description:
          "We do a final check with you before wrapping up so every priority on your list is taken care of.",
      },
    ],
    beforeAfter: [
      {
        id: "kitchen",
        label: "Kitchen Counter & Cooktop",
        caption:
          "Cooktop residue, counter spots, and dish clutter turned back into a clear, wiped-down workspace.",
        beforeImage: "/images/before-kitchen.jpg",
        afterImage: "/images/service-house-cleaning.jpg",
        beforeAlt: "Lived-in kitchen countertop and stovetop before cleaning",
        afterAlt: "Clean residential kitchen island and sink after cleaning",
      },
      {
        id: "carpet",
        label: "Hallway Carpet Rinse",
        caption:
          "Foot-traffic darkening and an old coffee spot extracted evenly down to bright carpet fibers.",
        beforeImage: "/images/before-carpet.jpg",
        afterImage: "/images/service-carpet-cleaning.jpg",
        beforeAlt: "Dull traffic-worn hallway carpet with stain before cleaning",
        afterAlt: "Freshly extracted and groomed living room carpet",
      },
    ],
    faqs: [
      {
        question: "Which Renton neighborhoods do you cover regularly?",
        answer:
          "We serve all of Renton including Renton Highlands, Kennydale, Fairwood, Benson Hill, Talbot Hill, and downtown, along with nearby Tukwila and Kent.",
      },
      {
        question: "Can I schedule a one-time deep clean without signing a recurring contract?",
        answer:
          "Yes. You are never locked into a subscription. Book a single house clean, carpet extraction, or move-out clean whenever you need one.",
      },
      {
        question: "What is included in a Renton move-out clean?",
        answer:
          "It covers empty-home details: inside all cabinets and drawers, inside the oven and fridge, baseboards, doors, window sills, bathrooms, and all floors.",
      },
      {
        question: "How should I prepare before your carpet cleaning crew arrives?",
        answer:
          "Moving small floor items like shoes, cords, or lightweight chairs out of the way helps us clean edge to edge smoothly. We can work carefully around heavier furniture.",
      },
      {
        question: "Do you handle evening cleaning for Renton offices?",
        answer:
          "Yes. Our commercial visits are scheduled after your office closes or on weekends so your staff and clients are never interrupted.",
      },
    ],
  },

  seattle: {
    services: [
      {
        id: "house-cleaning",
        title: "House Cleaning",
        shortDesc:
          "Focused home upkeep for Seattle townhomes, condos, and single-family homes on busy schedules.",
        details:
          "Multi-level townhomes and city kitchens collect dust fast. We handle kitchens, bathrooms, stair treads, glass, and floors cleanly so you come home to quiet order.",
        highlights: [
          "Multi-story townhomes, condos, and bungalows",
          "Detail work on kitchens, baths, and glass",
          "Reliable recurring or single-visit care",
        ],
        image: "/images/service-house-cleaning.jpg",
        imageAlt: "Spotless modern kitchen island and clean dining space",
      },
      {
        id: "carpet-cleaning",
        title: "Carpet Cleaning",
        shortDesc:
          "Deep hot-water extraction for Seattle bedroom carpets, stairs, and living areas with clean drying.",
        details:
          "Wet city sidewalks track fine grit indoors all year. We pre-treat spots and hallway lanes, rinse thoroughly, and leave fibers clean without heavy scents.",
        highlights: [
          "Stairways, bedrooms, and high-traffic paths",
          "Spot removal for coffee, pets, and everyday spills",
          "Low-moisture rinse suited for city apartments",
        ],
        image: "/images/service-carpet-cleaning.jpg",
        imageAlt: "Freshly extracted neutral residential carpet with groom marks",
      },
      {
        id: "moving",
        title: "Moving",
        shortDesc:
          "Careful local moving built for Seattle streets, townhome stairs, and condo elevator windows.",
        details:
          "We plan around loading zones and tight corners, pad furniture thoroughly, protect walls and floors, and place boxes cleanly in each room of your new home.",
        highlights: [
          "Townhome stairs and condo move coordination",
          "Blanket-wrapped furniture and floor runners",
          "Available alongside move-out cleaning",
        ],
        image: "/images/service-moving.jpg",
        imageAlt: "Neatly taped moving boxes stacked cleanly in sunlit entryway",
      },
      {
        id: "move-out-clean",
        title: "Move Out Clean",
        shortDesc:
          "Full empty-unit cleaning tailored to Seattle lease turnovers and home listing prep.",
        details:
          "Landlords and buyers check inside appliances, cabinets, closets, and window tracks. We work through every room from ceiling vents to floors after your move.",
        highlights: [
          "Inside cabinets, drawers, and bedroom closets",
          "Oven, fridge, dishwasher rim, and range hood",
          "Window tracks, baseboards, baths, and floors",
        ],
        image: "/images/service-move-out.jpg",
        imageAlt: "Empty sunlit apartment room after move-out cleaning",
      },
      {
        id: "commercial-cleaning",
        title: "Commercial Cleaning",
        shortDesc:
          "Dependable after-hours care for Seattle offices, design studios, and neighborhood clinics.",
        details:
          "Clean entry glass, clear desks, fresh breakrooms, and sanitized restrooms maintained quietly after hours by a consistent local crew.",
        highlights: [
          "After-hours or weekend commercial visits",
          "Glass partitions, reception, and break areas",
          "Straightforward communication, no broker middlemen",
        ],
        image: "/images/service-commercial.jpg",
        imageAlt: "Clean Seattle small office reception and meeting space",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Reach Out Directly",
        description:
          "Call (253) 239-8719 or email NickHunter70@gmail.com with your Seattle neighborhood, access notes, and service needs.",
      },
      {
        number: "02",
        title: "Confirm Plan & Quote",
        description:
          "We review layout, stairs or parking notes, and priorities so you receive a clear upfront quote.",
      },
      {
        number: "03",
        title: "Focused On-Time Visit",
        description:
          "Our crew arrives ready with all gear, works quietly through every level, and treats your space with care.",
      },
      {
        number: "04",
        title: "Final Review & Lockup",
        description:
          "Walk through the finished rooms with us in person, or let us lock up neatly if you are away at work.",
      },
    ],
    beforeAfter: [
      {
        id: "kitchen",
        label: "City Kitchen Detail",
        caption:
          "Grease spots on glass stovetops and counter stains cleaned down to a clear, dry finish.",
        beforeImage: "/images/before-kitchen.jpg",
        afterImage: "/images/service-house-cleaning.jpg",
        beforeAlt: "Residential kitchen countertop and glass cooktop before cleaning",
        afterAlt: "Spotless cleaned residential kitchen counter and sink",
      },
      {
        id: "carpet",
        label: "Carpet Deep Rinse",
        caption:
          "Rain-tracked grime and coffee marks extracted evenly from high-use residential carpeting.",
        beforeImage: "/images/before-carpet.jpg",
        afterImage: "/images/service-carpet-cleaning.jpg",
        beforeAlt: "Soiled hallway beige carpet prior to hot-water extraction",
        afterAlt: "Clean freshly extracted residential carpet",
      },
    ],
    faqs: [
      {
        question: "How do you handle Seattle street parking or building entry codes?",
        answer:
          "Just share any parking tips, callbox numbers, or lockbox instructions when you book. We note them ahead of time so arrival goes smoothly.",
      },
      {
        question: "Do you clean multi-story Seattle townhomes?",
        answer:
          "Yes. We clean three- and four-level townhomes regularly, including stair treads, handrails, half-baths, and top-floor bedrooms.",
      },
      {
        question: "Can you clean after my Seattle apartment lease move-out?",
        answer:
          "Yes. Once your furniture and boxes are out, we handle the full empty-unit clean — inside appliances, cabinets, blinds, baseboards, and carpets if needed.",
      },
      {
        question: "Can you clean while I work from home?",
        answer:
          "Of course. Let us know which room you are taking calls in and we will clean around your schedule quietly and save that room for a break.",
      },
      {
        question: "How quickly can I get a quote for a Seattle home or office?",
        answer:
          "Call (253) 239-8719 or email NickHunter70@gmail.com with square footage and service type — we respond promptly with a clear price.",
      },
    ],
  },

  bonneyLake: {
    services: [
      {
        id: "house-cleaning",
        title: "House Cleaning",
        shortDesc:
          "Warm, dependable upkeep for Bonney Lake, Lake Tapps, and Tehaleh homes — weekly, bi-weekly, or once.",
        details:
          "Keep busy family kitchens, bathrooms, playrooms, and entryways looking fresh without losing your weekend. We wipe, scrub, vacuum, and mop with honest care.",
        highlights: [
          "Kitchens, islands, pantries, and bath surfaces",
          "Dusting blinds, fans, trim, and furniture",
          "Clean floors across entryways and living rooms",
        ],
        image: "/images/service-house-cleaning.jpg",
        imageAlt: "Freshly cleaned family kitchen island and dining room",
      },
      {
        id: "carpet-cleaning",
        title: "Carpet Cleaning",
        shortDesc:
          "Thorough carpet extraction that removes lake-weekend mud, pet tracks, and everyday spots cleanly.",
        details:
          "Active households are tough on light carpets. We pre-treat high-use rooms and stairs, then rinse thoroughly so fibers dry soft and clean around kids and pets.",
        highlights: [
          "Pet- and kid-conscious cleaning approach",
          "Deep soil removal on stairs and family rooms",
          "No crunchy residue left behind after drying",
        ],
        image: "/images/service-carpet-cleaning.jpg",
        imageAlt: "Clean freshly groomed living room carpet in sunlit home",
      },
      {
        id: "moving",
        title: "Moving",
        shortDesc:
          "Careful local moving for Bonney Lake, Tehaleh, and East Pierce County homes without the stress.",
        details:
          "We protect wide entryways and fresh flooring, blanket-wrap furniture, load boxes neatly, and set each item in the right room at your next house.",
        highlights: [
          "Single-family homes, townhomes, and local moves",
          "Padded protection for furniture and stair rails",
          "Pair with move-out cleaning in one booking",
        ],
        image: "/images/service-moving.jpg",
        imageAlt: "Stacked moving boxes and folded moving blankets in bright entry",
      },
      {
        id: "move-out-clean",
        title: "Move Out Clean",
        shortDesc:
          "Complete empty-house cleaning for sellers, buyers, and renters preparing for final walkthroughs.",
        details:
          "We clean inside every cabinet, drawer, oven, fridge, and closet, wipe baseboards and window tracks, and finish all floors so the home shows cleanly.",
        highlights: [
          "Full kitchen appliance and cabinet interiors",
          "Bathrooms scrubbed top to bottom",
          "Trim, windowsills, doors, and vacuumed/mopped floors",
        ],
        image: "/images/service-move-out.jpg",
        imageAlt: "Empty bright move-in-ready home room with clean wood floors",
      },
      {
        id: "commercial-cleaning",
        title: "Commercial Cleaning",
        shortDesc:
          "Reliable local cleaning for Bonney Lake offices, retail shops, and community workspaces.",
        details:
          "Keep customer lobbies, desks, kitchenettes, glass doors, and restrooms neat on a steady after-hours schedule handled by neighbors you know.",
        highlights: [
          "Evening and weekend scheduling available",
          "Clean floors, clear glass, and fresh restrooms",
          "Easy direct communication with our team",
        ],
        image: "/images/service-commercial.jpg",
        imageAlt: "Clean local business reception area and office",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Give Us a Quick Call",
        description:
          "Call (253) 239-8719 or email NickHunter70@gmail.com and let us know what your home or office needs.",
      },
      {
        number: "02",
        title: "Honest Written Quote",
        description:
          "We go over room count, pets or special surfaces, and your preferred day, then share a clear price upfront.",
      },
      {
        number: "03",
        title: "Careful Local Visit",
        description:
          "Our crew arrives on time with supplies in hand and cleans thoroughly from top shelves to baseboards.",
      },
      {
        number: "04",
        title: "Walkthrough & Sign-Off",
        description:
          "We check every room with you before heading out so nothing on your checklist is overlooked.",
      },
    ],
    beforeAfter: [
      {
        id: "kitchen",
        label: "Family Kitchen Reset",
        caption:
          "Cooktop splatters, counter marks, and sink clutter wiped clean and ready for dinner prep.",
        beforeImage: "/images/before-kitchen.jpg",
        afterImage: "/images/service-house-cleaning.jpg",
        beforeAlt: "Busy family kitchen counter and stovetop before cleaning",
        afterAlt: "Clean sunlit family kitchen island and stainless sink",
      },
      {
        id: "carpet",
        label: "Living Room & Hall Carpet",
        caption:
          "Heavy foot-traffic lanes and dried spills extracted clean to restore soft, even carpet tone.",
        beforeImage: "/images/before-carpet.jpg",
        afterImage: "/images/service-carpet-cleaning.jpg",
        beforeAlt: "Foot-traffic worn carpet with coffee stain before extraction",
        afterAlt: "Freshly extracted plush beige carpet",
      },
    ],
    faqs: [
      {
        question: "Do you serve Lake Tapps, Tehaleh, and Buckley as well as Bonney Lake?",
        answer:
          "Yes. We drive across Bonney Lake, Lake Tapps, Tehaleh, Prairie Ridge, Sumner, Buckley, and Orting every week.",
      },
      {
        question: "Are your carpet and floor methods safe for homes with dogs and young kids?",
        answer:
          "Yes. We rinse thoroughly so sticky soap residue is not left behind on floors or carpets where kids play and pets nap.",
      },
      {
        question: "Can you clean a house before we list it for sale or right after moving out?",
        answer:
          "Yes. Our move-out clean covers inside cabinets, ovens, refrigerators, closets, baseboards, and windowsills so listings photograph and show cleanly.",
      },
      {
        question: "Do we need to book weekly, or can we just call seasonally?",
        answer:
          "Either works. Some Bonney Lake families have us every two weeks, while others call for spring deep cleans, holiday prep, or carpet extraction once or twice a year.",
      },
      {
        question: "How do I get on the schedule?",
        answer:
          "Call or text (253) 239-8719 or email NickHunter70@gmail.com with your neighborhood and what you need done.",
      },
    ],
  },
};
