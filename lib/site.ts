export const site = {
  name: "ALISA PR",
  legalName: "ALISA PR Communication Consultancy",
  founder: "Alisa D'Souza",
  founderTitle: "Founder & PR Consultant",
  url: "https://www.alisapr.com",
  tagline: "Your story, heard around the world.",
  description:
    "ALISA PR is a founder-led PR and digital marketing consultancy in Dubai. Alisa D'Souza brings 20 years of media relations, reputation and brand storytelling to brands across the UAE, GCC and worldwide.",
  email: "alisa@alisapr.com",
  phone: "+971 50 785 8298",
  phoneHref: "tel:+971507858298",
  whatsapp: "https://wa.me/971507858298?text=" + encodeURIComponent("Hi Alisa, I found you on alisapr.com and would like to talk about PR for my brand."),
  whatsappPlain: "https://wa.me/971507858298",
  city: "Dubai",
  country: "United Arab Emirates",
  founded: "2017",
  hours: "Mon–Fri, 9:00–18:00 GST",
  social: {
    linkedinCompany: "https://www.linkedin.com/company/alisa-pr/",
    linkedinAlisa: "https://ae.linkedin.com/in/alisadsouza",
    instagram: "https://www.instagram.com/alisadsouza",
    facebookPage: "https://www.facebook.com/share/1JbXR7JQnS/",
    facebookAlisa: "https://www.facebook.com/share/1HmeoWFHRW/",
  },
  stats: [
    { value: 20, suffix: "+", label: "years in PR leadership" },
    { value: 70, suffix: "+", label: "brands represented" },
    { value: 5, suffix: "", label: "specialist sectors" },
    { value: 2017, suffix: "", label: "independent since", plain: true },
  ],
  markets: ["UAE & GCC", "Saudi Arabia", "Europe", "Asia", "Americas"],
} as const;

export type NavItem = { label: string; href: string; children?: { label: string; href: string; desc?: string }[] };

export const mainNav: NavItem[] = [
  { label: "About Alisa", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Clients", href: "/client-experience" },
  {
    label: "Insights",
    href: "/blog",
    children: [
      { label: "Blog", href: "/blog", desc: "Answers on PR, media & search" },
      { label: "Press", href: "/press", desc: "ALISA PR in the news" },
      { label: "Events", href: "/events", desc: "Launches, media events & awards" },
    ],
  },
];
