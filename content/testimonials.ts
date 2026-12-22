export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  source?: { label: string; url: string };
  published: boolean;
};

/**
 * Only entries with `published: true` appear on the site.
 *
 * The first three are short, real statements clients made publicly when they
 * appointed ALISA PR, linked to the article they come from.
 *
 * To add a client testimonial: get the client's written approval, paste the
 * quote, set published: true.
 */
export const testimonials: Testimonial[] = [
  {
    quote: "We look forward to working with ALISA PR to add further value, build credibility and bring our brand story live and beyond.",
    name: "Parvez Mhd",
    role: "Managing Director",
    company: "Bar Baar",
    source: { label: "Communicate Online", url: "https://communicateonline.me/news/bar-baar-appoints-alisa-pr-as-its-pr-agency/" },
    published: true,
  },
  {
    quote: "We are excited and look forward to working with ALISA PR to create awareness…",
    name: "Dylan Chou",
    role: "General Manager",
    company: "Meridian",
    source: { label: "Campaign Middle East", url: "https://campaignme.com/meridian-appoints-alisa-pr/" },
    published: true,
  },
  {
    quote: "We look forward to working with ALISA PR to add further value, build strong relationships and bring our unique brand story of good people, good food and good fun.",
    name: "Julianne Holt-Kailihiwa",
    role: "CEO",
    company: "Sumo International",
    source: { label: "Campaign Middle East", url: "https://campaignme.com/sumo-sushi-bento-appoints-alisa-pr-as-its-pr-agency/" },
    published: true,
  },
  // Example slot: replace with a real, approved client quote, then set published: true.
  { quote: "", name: "", role: "", company: "", published: false },
];

export const publishedTestimonials = testimonials.filter((t) => t.published && t.quote);
