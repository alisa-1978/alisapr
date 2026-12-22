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
  {
    title: "Top 10 Indian Leaders Revolutionizing the Gulf Region in 2024",
    outlet: "The Emirates Times",
    url: "https://theemiratestimes.com/top-10-indian-leaders-in-gulf/",
    type: "Feature",
    excerpt: "Alisa D'Souza is named among ten Indian leaders shaping the Gulf, for her work in PR and brand building.",
  },
  {
    title: "Top 10 Indian Women Entrepreneurs in UAE",
    outlet: "Best Startup Story",
    url: "https://www.beststartupstory.com/top-10-indian-women-entrepreneurs-in-uae",
    type: "Feature",
    excerpt: "Alisa D'Souza is listed second in this round-up of Indian women founders building businesses in the UAE.",
  },
  {
    title: "Alisa D'Souza: The woman behind brands' voice",
    outlet: "Dubai Vibes Magazine",
    url: "https://www.dubaivibesmagazine.ae/alisa-dsouza-the-woman-behind-brands-voice/",
    type: "Feature",
    excerpt: "An interview with Alisa on growing up in the UAE, starting out as a receptionist and launching her own agency.",
  },
  {
    title: "Eros Group appoints ALISA PR as its PR agency",
    outlet: "Campaign Middle East",
    url: "https://campaignme.com/eros-group-appoints-alisa-pr-as-its-pr-agency/",
    type: "Appointment",
    excerpt: "The UAE electronics distributor and retailer brought in ALISA PR to run its public relations.",
  },
  {
    title: "Telephony Communications Technologies (TCT) appoints ALISA PR",
    outlet: "Eye of Riyadh",
    url: "https://www.eyeofriyadh.com/news/details/telephony-communications-technologies-tct-appoints-alisa-pr-as-its-pr-agency",
    type: "Appointment",
    excerpt: "The ICT and telecoms provider hired ALISA PR to raise awareness of its work across the UAE.",
  },
  {
    title: "Herman Miller Middle East appoints ALISA PR",
    outlet: "Campaign Middle East",
    url: "https://campaignme.com/herman-miller-middle-east-appoints-alisa-pr/",
    type: "Appointment",
    excerpt: "ALISA PR took on PR for the furniture brand, building its profile across the region.",
  },
  {
    title: "ALISA PR wins Burjeel Hospital for Advanced Surgery",
    outlet: "OMNES Media",
    url: "https://omnesmedia.com/en/media-news/alisa-pr-wins-burjeel-hospital-for-advanced-surgery-pr-activities",
    type: "Appointment",
    excerpt: "The Dubai hospital chose ALISA PR to share its doctors' insights and rare surgical cases with the media.",
  },
];

export const pressOutlets = ["Campaign Middle East", "Communicate", "Arabian Marketer", "Women Entrepreneurs Review", "MediaAvataar MENA", "The Emirates Times", "Best Startup Story", "Dubai Vibes Magazine", "Eye of Riyadh", "OMNES Media", "WOW Business"];
