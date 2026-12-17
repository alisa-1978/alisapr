import type { SectorSlug } from "./clients";

export type IndustrySlug =
  | "real-estate" | "design-architecture" | "fintech" | "education" | "sports" | "consumer-electronics"
  | "lifestyle" | "hospitality" | "travel-aviation" | "fashion-beauty" | "food-beverage" | "healthcare" | "retail"
  | "loyalty-rewards" | "motoring" | "oil-gas" | "telecommunications" | "sustainability" | "government-non-profit"
  | "awards-events";

/** Client industries, in the order used on Alisa's CV. Each maps to one of the 5 sector pages. */
export const industries: { slug: IndustrySlug; title: string; sector: SectorSlug }[] = [
  { slug: "real-estate", title: "Real Estate", sector: "business-finance" },
  { slug: "design-architecture", title: "Design & Architecture", sector: "consumer-lifestyle" },
  { slug: "fintech", title: "Fintech, Blockchain & Cryptocurrency", sector: "business-finance" },
  { slug: "education", title: "Education", sector: "corporate" },
  { slug: "sports", title: "Sports", sector: "consumer-lifestyle" },
  { slug: "consumer-electronics", title: "Consumer Electronics & Technology", sector: "trade-technology" },
  { slug: "lifestyle", title: "Lifestyle", sector: "consumer-lifestyle" },
  { slug: "hospitality", title: "Hospitality", sector: "consumer-lifestyle" },
  { slug: "travel-aviation", title: "Travel & Aviation", sector: "consumer-lifestyle" },
  { slug: "fashion-beauty", title: "Fashion & Beauty", sector: "consumer-lifestyle" },
  { slug: "food-beverage", title: "Food & Beverage (F&B)", sector: "consumer-lifestyle" },
  { slug: "healthcare", title: "Healthcare", sector: "healthcare" },
  { slug: "retail", title: "Retail", sector: "consumer-lifestyle" },
  { slug: "loyalty-rewards", title: "Loyalty & Rewards", sector: "business-finance" },
  { slug: "motoring", title: "Motoring", sector: "trade-technology" },
  { slug: "oil-gas", title: "Oil & Gas", sector: "corporate" },
  { slug: "telecommunications", title: "Telecommunications", sector: "trade-technology" },
  { slug: "sustainability", title: "Sustainability", sector: "corporate" },
  { slug: "government-non-profit", title: "Government & Non-Profit", sector: "corporate" },
  { slug: "awards-events", title: "Awards & Industry Events", sector: "corporate" },
];
