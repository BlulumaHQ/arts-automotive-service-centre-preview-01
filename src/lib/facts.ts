// Every fact on this site, in one place. Source: the client's two earlier previews (legacy branch of
// this repo and arts-automotive-service-centre-preview-02), which were built from their old website,
// plus what is printed on the client's own storefront sign and BCAA badge. Nothing invented:
// no prices, hours, ratings, counts or extra reviews.

export const FACTS = {
  name: "Art's Automotive Service Centre",
  short: "Art's Automotive",
  phone: "(604) 879-8555",
  phoneHref: "tel:+16048798555",
  street: "675 Clark Drive",
  city: "Vancouver, BC V5L 3H9",
  maps: "https://www.google.com/maps/search/?api=1&query=675+Clark+Drive+Vancouver+BC+V5L+3H9",
  years: 28, // "for over 28 years"
  tagline: "Good & honest auto repair",
  sign: "Complete Automotive Service · Import and Domestic", // storefront sign
  badge: "BCAA Approved Auto Repair Services", // the client's badge (the old previews misspelt it BCCAA)
  payments: ["Visa", "Mastercard", "Cash", "Interac"],
} as const;

export const ABOUT = [
  "For over 28 years Art's Automotive has been taking care of all their customer's vehicle repair needs. We can proudly say that if you try us once you will never take your car anywhere else.",
  "It's always a bad day when your car breaks down, we can help by fixing it right the first time!",
  "Let Art and his crew get you back on the road fast.",
];

export const REVIEW = {
  quote:
    "Art's Automotive is the first automotive shop that I have gone to and received not only amazing service, but also honest service. Art and the staff are amazingly helpful and friendly. I have gone through hell and back with my vehicle and with other mechanics and Art and his staff make it all a little more bearable. I can trust Art, and as a woman going to see a mechanic, that says a lot! I will never trust my vehicle with anyone else.",
  who: "A satisfied customer",
};

export type Service = { slug: string; title: string; desc: string; icon: IconKey; href: string };
export type IconKey = "engine" | "brake" | "oil" | "gears" | "battery" | "temp" | "shock" | "exhaust" | "snow" | "wrench";

export const SERVICES: Service[] = [
  { slug: "engine", title: "Engine Repair", desc: "Complete engine diagnostics and repair services.", icon: "engine", href: "/services/engine-repair" },
  { slug: "brakes", title: "Brake Service", desc: "Brake inspection, repair and replacement.", icon: "brake", href: "/services/brake-service" },
  { slug: "oil", title: "Oil Changes", desc: "Regular oil changes and filter replacement.", icon: "oil", href: "/services/oil-changes" },
  { slug: "transmission", title: "Transmission Service", desc: "Transmission diagnostics and service.", icon: "gears", href: "/services/transmission" },
  { slug: "electrical", title: "Electrical Diagnostics", desc: "Electrical system troubleshooting and repair.", icon: "battery", href: "/services/electrical" },
  { slug: "cooling", title: "Cooling System Service", desc: "Radiator and cooling system maintenance.", icon: "temp", href: "/services/cooling-system" },
  { slug: "suspension", title: "Suspension Repair", desc: "Shock and strut replacement.", icon: "shock", href: "/services/suspension" },
  { slug: "exhaust", title: "Exhaust System Repair", desc: "Muffler and exhaust system repair.", icon: "exhaust", href: "/services/exhaust" },
  { slug: "ac", title: "Air Conditioning Service", desc: "A/C service and repair.", icon: "snow", href: "/services/air-conditioning" },
  { slug: "maintenance", title: "Preventive Maintenance", desc: "Scheduled maintenance services.", icon: "wrench", href: "/services/maintenance" },
];

// Photos. The shop interior, engine and brake photos come from the earlier previews and are
// illustrative: never caption them as Art's own bays or staff. The team and storefront photos and
// the badge are the client's own.
export const PHOTOS = {
  bays: { src: "/images/auto-repair-shop-vancouver-service-bays.webp", alt: "Car raised on a hoist in a busy repair shop" },
  engine: { src: "/images/mechanic-engine-repair-vancouver.webp", alt: "Mechanic working under the hood of a car" },
  brake: { src: "/images/brake-rotor-replacement-vancouver.webp", alt: "Brake rotor being fitted to a car" },
  team: { src: "/images/arts-automotive-team-clark-drive.webp", alt: "Art and his crew in the shop" },
  store: { src: "/images/arts-automotive-storefront-clark-drive.webp", alt: "Art's Automotive storefront on Clark Drive" },
  badge: { src: "/images/bcaa-approved-auto-repair-badge.webp", alt: "BCAA Approved Auto Repair Services badge" },
};

export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Art" },
  { href: "/contact", label: "Contact" },
] as const;
