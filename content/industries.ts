import type { SectorSlug } from "./clients";

export type IndustrySlug =
  | "real-estate" | "design-architecture" | "fintech" | "education" | "sports" | "consumer-electronics"
  | "lifestyle" | "hospitality" | "travel-aviation" | "fashion-beauty" | "food-beverage" | "healthcare" | "retail"
  | "loyalty-rewards" | "motoring" | "oil-gas" | "telecommunications" | "sustainability" | "government-non-profit"
  | "awards-events" | "celebrities";

/** Client industries, in the order used on Alisa's CV. Each maps to one of the 5 sector pages.
 *  Set `href` while an industry has no clients listed, since it has no section on /client-experience to jump to. */
export const industries: { slug: IndustrySlug; title: string; sector: SectorSlug; icon: string; href?: string }[] = [
  { slug: "real-estate", title: "Real Estate", sector: "business-finance", icon: "Building2" },
  { slug: "design-architecture", title: "Design", sector: "consumer-lifestyle", icon: "PencilRuler" },
  { slug: "fintech", title: "Fintech", sector: "business-finance", icon: "Wallet" },
  { slug: "education", title: "Education", sector: "corporate", icon: "GraduationCap" },
  { slug: "sports", title: "Sports", sector: "consumer-lifestyle", icon: "Trophy" },
  { slug: "consumer-electronics", title: "Technology", sector: "trade-technology", icon: "Cpu" },
  { slug: "lifestyle", title: "Lifestyle", sector: "consumer-lifestyle", icon: "Sparkles" },
  { slug: "hospitality", title: "Hospitality", sector: "consumer-lifestyle", icon: "Hotel" },
  { slug: "travel-aviation", title: "Travel", sector: "consumer-lifestyle", icon: "Plane" },
  { slug: "fashion-beauty", title: "Fashion", sector: "consumer-lifestyle", icon: "Shirt" },
  { slug: "food-beverage", title: "Food", sector: "consumer-lifestyle", icon: "UtensilsCrossed" },
  { slug: "healthcare", title: "Healthcare", sector: "healthcare", icon: "HeartPulse" },
  { slug: "retail", title: "Retail", sector: "consumer-lifestyle", icon: "ShoppingBag" },
  { slug: "loyalty-rewards", title: "Loyalty", sector: "business-finance", icon: "Gift" },
  { slug: "motoring", title: "Motoring", sector: "trade-technology", icon: "Car" },
  { slug: "oil-gas", title: "Energy", sector: "corporate", icon: "Fuel" },
  { slug: "telecommunications", title: "Telecom", sector: "trade-technology", icon: "RadioTower" },
  { slug: "sustainability", title: "Sustainability", sector: "corporate", icon: "Leaf" },
  { slug: "government-non-profit", title: "Government", sector: "corporate", icon: "Landmark" },
  { slug: "awards-events", title: "Awards", sector: "corporate", icon: "Award" },
  { slug: "celebrities", title: "Celebrities", sector: "consumer-lifestyle", icon: "Star", href: "/sectors/consumer-lifestyle" },
];
