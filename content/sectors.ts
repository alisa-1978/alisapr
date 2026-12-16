import type { SectorSlug } from "./clients";

export type Sector = {
  slug: SectorSlug;
  title: string;
  icon: string;
  summary: string;
  intro: string;
  focus: string[];
  services: string[];
  metaTitle: string;
  metaDescription: string;
};

export const sectors: Sector[] = [
  {
    slug: "healthcare",
    title: "Healthcare",
    icon: "HeartPulse",
    summary: "Hospitals, clinics, pharma and diagnostics that need trust above all.",
    intro:
      "Healthcare PR in the UAE demands accuracy, sensitivity and regulatory awareness. ALISA PR has supported leading hospital groups, specialist clinics and life-science brands with doctor profiling, health awareness campaigns and launch communications.",
    focus: ["Doctor and specialist profiling", "Hospital and clinic launches", "Health awareness days and campaigns", "Patient-story content handled with care", "Crisis and reputation readiness"],
    services: ["public-relations", "media-training", "reputation-crisis-communication", "seo-aeo-geo-website-development"],
    metaTitle: "Healthcare PR Agency Dubai | Hospital & Clinic PR | ALISA PR",
    metaDescription: "Healthcare PR in Dubai and the UAE for hospitals, clinics, pharma and diagnostics. Doctor profiling, launches and health campaigns.",
  },
  {
    slug: "consumer-lifestyle",
    title: "Consumer & Lifestyle",
    icon: "ShoppingBag",
    summary: "Fashion, F&B, hospitality, retail and beauty brands that live on buzz.",
    intro:
      "From Arab Fashion Week to Dubai's favourite restaurants, we create the moments, media coverage and creator buzz that consumer and lifestyle brands depend on.",
    focus: ["Restaurant and venue openings", "Fashion and beauty launches", "Influencer and creator programmes", "Media tastings and experiences", "Social content and Meta ads"],
    services: ["public-relations", "influencer-creator-marketing", "events-launches", "social-media-content"],
    metaTitle: "Lifestyle PR Agency Dubai | F&B, Fashion & Hospitality PR | ALISA PR",
    metaDescription: "Consumer and lifestyle PR in Dubai for F&B, fashion, hospitality and retail brands. Launches, influencers and media buzz.",
  },
  {
    slug: "business-finance",
    title: "Business & Finance",
    icon: "Landmark",
    summary: "Fintech, loyalty, payments, real estate and investment firms.",
    intro:
      "Financial and real-estate brands win on credibility. We place founders and executives in business media, translate complex products into clear stories, and support funding, partnership and market-entry announcements.",
    focus: ["Business and trade media relations", "Funding and partnership announcements", "Executive thought leadership", "Real-estate project launches", "Market entry into the UAE and GCC"],
    services: ["public-relations", "media-training", "seo-aeo-geo-website-development", "meta-ads-performance-marketing"],
    metaTitle: "Financial PR Agency Dubai | Fintech & Real Estate PR | ALISA PR",
    metaDescription: "Business and financial PR in Dubai for fintech, loyalty, payments, investment and real-estate brands.",
  },
  {
    slug: "trade-technology",
    title: "Trade & Technology",
    icon: "Cpu",
    summary: "Consumer electronics, enterprise tech, telecoms and trade bodies.",
    intro:
      "We have launched devices for global electronics leaders and helped enterprise technology firms explain their value to regional media and buyers, with launch events, product reviews and executive interviews.",
    focus: ["Product launches and reviews", "Tech and trade media relations", "Enterprise case studies", "Trade show and exhibition PR", "B2B LinkedIn and search"],
    services: ["public-relations", "brand-strategy-communications", "events-launches", "seo-aeo-geo-website-development"],
    metaTitle: "Technology PR Agency Dubai | Tech & B2B PR UAE | ALISA PR",
    metaDescription: "Technology and trade PR in Dubai for electronics, enterprise tech, telecoms and trade organisations.",
  },
  {
    slug: "corporate",
    title: "Corporate",
    icon: "Building2",
    summary: "Corporates, government-linked entities, education and non-profits.",
    intro:
      "Corporate communications that build reputation with every stakeholder: media, government, partners, employees and communities, from expo pavilions and trade organisations to schools and charities.",
    focus: ["Corporate reputation and positioning", "Stakeholder and government relations support", "CSR and ESG storytelling", "Internal and leadership communications", "Expo, conference and summit PR"],
    services: ["public-relations", "reputation-crisis-communication", "media-training", "events-launches"],
    metaTitle: "Corporate Communications Agency Dubai | Corporate PR | ALISA PR",
    metaDescription: "Corporate PR and communications in Dubai for corporates, education, government-linked entities and non-profits.",
  },
];

export const getSector = (slug: string) => sectors.find((s) => s.slug === slug);
