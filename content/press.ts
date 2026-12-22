export type PressItem = {
  title: string;
  outlet: string;
  url?: string;
  type: "Appointment" | "Award" | "Feature" | "Event";
  date?: string;
  excerpt: string;
};

// Real coverage found online. Add new items at the top.
export const press: PressItem[] = [
  {
    title: "PR & Marketing Recognition, Business Frontier Leadership Conclave & Awards 2026",
    outlet: "Business Frontier · WOW Business",
    type: "Award",
    date: "2026-09-04",
    excerpt: "ALISA PR received the PR & Marketing Recognition at the Business Frontier Leadership Conclave & Awards in Dubai.",
  },
  {
    title: "Arab Fashion Council awards AFW PR mandate to Alisa PR",
    outlet: "Arabian Marketer",
    url: "https://arabianmarketer.ae/?p=18996",
    type: "Appointment",
    excerpt: "Alisa PR was appointed to handle PR for the sixth edition of Arab Fashion Week in Dubai, announced at a media ceremony aboard the Queen Elizabeth 2 at Port Rashid.",
  },
  {
    title: "Bar Baar appoints ALISA PR as its PR agency",
    outlet: "Campaign Middle East",
    url: "https://campaignme.com/bar-baar-appoints-alisa-pr-as-its-pr-agency/",
    type: "Appointment",
    excerpt: "ALISA PR took on all PR activity for Bar Baar, the social hub and gastropub at Majestic Hotel, Bur Dubai.",
  },
  {
    title: "Meridian appoints ALISA PR in the Middle East",
    outlet: "Campaign Middle East",
    url: "https://campaignme.com/meridian-appoints-alisa-pr/",
    type: "Appointment",
    excerpt: "The global men's grooming brand chose ALISA PR to build brand recognition across the UAE and Saudi Arabia.",
  },
  {
    title: "Sumo Sushi & Bento appoints ALISA PR",
    outlet: "Campaign Middle East",
    url: "https://campaignme.com/sumo-sushi-bento-appoints-alisa-pr-as-its-pr-agency/",
    type: "Appointment",
    excerpt: "One of the region's original Japanese restaurant brands appointed ALISA PR for PR across its UAE outlets.",
  },
  {
    title: "Bar Baar appoints ALISA PR as its PR Agency",
    outlet: "Communicate Online",
    url: "https://communicateonline.me/news/bar-baar-appoints-alisa-pr-as-its-pr-agency/",
    type: "Appointment",
    excerpt: "Regional marketing title Communicate reported on the Bar Baar mandate and the brand's plans with ALISA PR.",
  },
  {
    title: "Alisa D'Souza: Impacting society for the betterment of tomorrow",
    outlet: "Women Entrepreneurs Review",
    url: "https://womenentrepreneursreview.com/leader/alisa-d-souza-impacting-society-for-the-betterment-of-tomorrow-vid-2817.html",
    type: "Feature",
    excerpt: "A leadership profile of Alisa D'Souza, her years in Dubai and the founding of ALISA PR in 2017.",
  },
  {
    title: "ALISA PR wins Ramadan campaign for Human Appeal International",
    outlet: "MediaAvataar MENA",
    url: "https://mediaavataarme.com/news/print/6702/alisa-pr-wins-ramadan-campaign-pr-with-ajman-government-entity-human-appeal-international/",
    type: "Appointment",
    excerpt: "The charity, an Ajman Government entity, chose ALISA PR to promote its Ramadan giving campaigns, smart services and new identity.",
  },
];

export const pressOutlets = ["Campaign Middle East", "Communicate", "Arabian Marketer", "Women Entrepreneurs Review", "MediaAvataar MENA", "WOW Business"];
