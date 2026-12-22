/**
 * Editorial visual identity for each service card.
 * Direction: Gen Z energy, grown-up credibility. Signature orange, black and white;
 * oversized two-tone headlines; black-and-white flash photography; poster graphics,
 * repeated outlined words and bold grid tiles.
 */
export type VisualKind =
  | "press" | "poster" | "calm" | "tiles" | "onair" | "launch" | "scroll" | "bars" | "found" | "viewfinder";

export type ServiceVisual = {
  theme: "dark" | "orange" | "white";
  kind: VisualKind;
  /** First headline line (white or ink). */
  line1: string;
  /** Second headline line (orange, or white on orange cards). */
  line2: string;
  /** Short tag shown on the visual. */
  tag: string;
};

export const serviceVisuals: Record<string, ServiceVisual> = {
  "public-relations": { theme: "dark", kind: "press", line1: "Make headlines", line2: "that matter.", tag: "Press · Interviews · Features" },
  "brand-strategy-communications": { theme: "orange", kind: "poster", line1: "One brand.", line2: "One voice.", tag: "Positioning · Messaging" },
  "reputation-crisis-communication": { theme: "dark", kind: "calm", line1: "Stay calm.", line2: "Stay credible.", tag: "24/7 response plan" },
  "influencer-creator-marketing": { theme: "dark", kind: "tiles", line1: "Right creators.", line2: "Real reach.", tag: "Creators · UGC" },
  "media-training": { theme: "white", kind: "onair", line1: "Speak up.", line2: "Get quoted.", tag: "● On air" },
  "events-launches": { theme: "dark", kind: "launch", line1: "Launch loud.", line2: "Be remembered.", tag: "Launches · Media wall · Stage" },
  "social-media-content": { theme: "orange", kind: "scroll", line1: "Content that", line2: "stops the scroll.", tag: "New Reel ▶" },
  "meta-ads-performance-marketing": { theme: "dark", kind: "bars", line1: "Spend smart.", line2: "Scale fast.", tag: "Sponsored" },
  "seo-aeo-geo-website-development": { theme: "white", kind: "found", line1: "Get found.", line2: "On Google & AI.", tag: "Web in 48h" },
  "media-production": { theme: "dark", kind: "viewfinder", line1: "Make your story", line2: "impossible to ignore.", tag: "Photography · Film · Design" },
};

export const getServiceVisual = (slug: string): ServiceVisual =>
  serviceVisuals[slug] ?? { theme: "dark", kind: "press", line1: "Your story.", line2: "Heard.", tag: "ALISA PR" };
