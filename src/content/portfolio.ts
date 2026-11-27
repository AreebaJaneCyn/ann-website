/**
 * Portfolio: app interfaces from the "Anovate - Showcase" Figma file.
 * Screens were extracted from the file's embedded images (public/portfolio/*.webp).
 * Descriptions only state what the screens show. Add client names, links or results
 * only where they are confirmed and approved for publication.
 */
export type Screen = { src: string; alt: string; width: number; height: number };

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  features: string[];
  screens: Screen[];
};

const s = (file: string, alt: string, width: number, height: number): Screen => ({ src: `/portfolio/${file}.webp`, alt, width, height });

export const projects: Project[] = [
  {
    slug: "healthcare-pro",
    name: "Healthcare Pro",
    category: "Healthcare",
    summary: "A personalised wellness app that keeps patients on top of their prescriptions, with clear daily schedules and medication details.",
    features: ["Prescription schedule", "Medication details", "Refill requests", "Secure health profile"],
    screens: [
      s("healthcare-pro-splash", "Healthcare Pro splash screen: Your Path to Personalized Wellness", 720, 1566),
      s("healthcare-pro-medications", "Healthcare Pro My Medications screen with a prescription schedule", 720, 1566),
    ],
  },
  {
    slug: "logi-link",
    name: "Logi-Link",
    category: "Logistics",
    summary: "A shipment tracking app for cargo customers: track deliveries, start new shipments and see every active order at a glance.",
    features: ["Shipment tracking", "Quick actions", "Active shipments list", "Delivery offers"],
    screens: [
      s("logi-link-splash", "Logi-Link splash screen: Fast. Secure. Everywhere.", 720, 1566),
      s("logi-link-dashboard", "Logi-Link dashboard with tracking search and active shipments", 720, 1566),
    ],
  },
  {
    slug: "snapeats",
    name: "Snapeats",
    category: "Food & Delivery",
    summary: "A healthy food ordering app with tempting visuals, promotional offers and quick access to favourite meals.",
    features: ["Onboarding", "Discount vouchers", "Category browsing", "Favourites"],
    screens: [
      s("snapeats-welcome", "Snapeats welcome screen: Healthy Eating Made Easy", 402, 874),
      s("snapeats-offers", "Snapeats home screen with offers and favourite dishes", 402, 874),
    ],
  },
  {
    slug: "afriluv",
    name: "AfriLuv",
    category: "Social & Dating",
    summary: "A dating app for Africans in America, with swipeable profiles, instant match moments and in-app chat.",
    features: ["Profile swiping", "Match celebrations", "Chat", "Branded onboarding"],
    screens: [
      s("afriluv-splash", "AfriLuv splash screen", 375, 812),
      s("afriluv-profile", "AfriLuv profile card with swipe actions", 375, 812),
      s("afriluv-match", "AfriLuv It's a Match screen", 375, 812),
    ],
  },
  {
    slug: "lukanic",
    name: "Lukanic",
    category: "Music & Entertainment",
    summary: "A music community app where fans follow artists, join the conversation and discover popular art and merchandise.",
    features: ["Artist profiles", "Social feed", "Art marketplace", "Dark, media-first UI"],
    screens: [
      s("lukanic-splash", "Lukanic splash screen", 429, 928),
      s("lukanic-feed", "Lukanic social feed with artist posts", 433, 937),
      s("lukanic-artists", "Lukanic music screen with artists and popular art", 375, 812),
    ],
  },
  {
    slug: "fitnuo",
    name: "FitNuo",
    category: "Health & Fitness",
    summary: "A fitness app that helps people find workout buddies, with fast sign-in through Apple, Google or email.",
    features: ["Social sign-in", "Workout partners", "Energetic visual style"],
    screens: [s("fitnuo-welcome", "FitNuo welcome screen: Gym Time! Let's Be Workout Buddies!", 375, 812)],
  },
  {
    slug: "travel",
    name: "Travel Explorer",
    category: "Travel",
    summary: "A travel discovery app for finding popular destinations and nearby places, with a bold, photo-led start screen.",
    features: ["Destination search", "Popular places", "Nearest places", "Route shortcuts"],
    screens: [
      s("travel-splash", "Travel app start screen with a beach photo", 720, 1558),
      s("travel-destinations", "Travel app explore screen: Find Your Happiness With Us", 720, 1558),
    ],
  },
  {
    slug: "stitches",
    name: "Stitches",
    category: "Marketplace",
    summary: "A marketplace for embroidery designs, with a hand-crafted visual identity and an easy catalogue to browse.",
    features: ["Design catalogue", "Search", "Illustrated onboarding"],
    screens: [
      s("stitches-welcome", "Stitches floral embroidery welcome screen", 375, 812),
      s("stitches-browse", "Stitches Browse All Stitches catalogue", 375, 812),
    ],
  },
  {
    slug: "artists-log",
    name: "Artists Log",
    category: "Music & Entertainment",
    summary: "An onboarding experience for an artists' community app, built around a mosaic of artist portraits.",
    features: ["Onboarding", "Artist community", "Bold typography"],
    screens: [s("artists-log-welcome", "Artists Log welcome screen", 375, 812)],
  },
  {
    slug: "profile",
    name: "Pro Profile",
    category: "Career",
    summary: "A professional profile app that presents a person's background, education and portfolio in one scrollable page.",
    features: ["About section", "Academic background", "Portfolio", "Social links"],
    screens: [s("profile-profile", "Full-length professional profile screen", 402, 1816)],
  },
  {
    slug: "scanopp",
    name: "ScanOpp",
    category: "Utilities",
    summary: "A branded launch experience for the ScanOpp app, with a confident gold identity and a single, clear call to continue.",
    features: ["Brand identity", "Splash & onboarding"],
    screens: [s("scanopp-splash", "ScanOpp splash screen", 402, 874)],
  },
];

export const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
export const allScreens = projects.flatMap((p) => p.screens.map((sc) => ({ ...sc, project: p.name, slug: p.slug })));

/**
 * Interactive Figma prototypes, embedded with Figma's official embed player.
 * The Figma file must be shared as "Anyone with the link can view" for the embed to load.
 */
export type Prototype = { slug: string; name: string; summary: string; figmaUrl: string; embedUrl: string };

const figmaEmbed = (fileKey: string, name: string, nodeId: string) =>
  `https://embed.figma.com/proto/${fileKey}/${name}?node-id=${nodeId}&embed-host=anovate-system`; // no scaling override: uses the prototype's own Figma settings

export const prototypes: Prototype[] = [
  {
    slug: "showcase-prototype",
    name: "Anovate Showcase",
    summary: "Click through our showcase as a live Figma prototype: tap, swipe and move between the app screens just as a user would.",
    figmaUrl: "https://www.figma.com/proto/5eCWxZY2aJcykieeuBvQg2/Anovate---Showcase?node-id=0-1",
    embedUrl: figmaEmbed("5eCWxZY2aJcykieeuBvQg2", "Anovate---Showcase", "0-1"),
  },
];
